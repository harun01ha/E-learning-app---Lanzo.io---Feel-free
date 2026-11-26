/**
 * The request board at lanzo.io/review (server-only logic, used by the page
 * and /api/reviews). Members post a request or review under a username and
 * vote for the posts they agree with: one vote per person per post.
 */
import type { Payload } from "payload";
import { z } from "zod";

export const MAX_TEXT = 500;
export const MAX_USERNAME = 30;
/** Posts one account may add in a day, a brake against spam. */
export const POSTS_PER_DAY = 5;

export const reviewInput = z.object({
  text: z.string().trim().min(3).max(MAX_TEXT),
  username: z
    .string()
    .trim()
    .min(2)
    .max(MAX_USERNAME)
    // Letters (any language), digits, spaces and a few marks.
    .regex(/^[\p{L}\p{N} ._'-]+$/u),
});

export type ReviewInput = z.infer<typeof reviewInput>;

export type ReviewItem = {
  id: number;
  text: string;
  username: string;
  votes: number;
  reply: string | null;
  createdAt: string;
  mine: boolean;
  voted: boolean;
};

export type Sort = "top" | "new";

const idOf = (v: unknown) =>
  typeof v === "object" && v !== null
    ? (v as { id: number }).id
    : (v as number);

/** Visible posts, most votes (or newest) first, with what this viewer did. */
export async function listReviews(
  payload: Payload,
  viewerId: number | null,
  sort: Sort = "top",
): Promise<ReviewItem[]> {
  const { docs } = await payload.find({
    collection: "reviews",
    where: { hidden: { not_equals: true } },
    sort: sort === "top" ? ["-votes", "-createdAt"] : "-createdAt",
    limit: 200,
    depth: 0,
    overrideAccess: true,
  });
  let voted = new Set<number>();
  if (viewerId !== null && docs.length) {
    const votes = await payload.find({
      collection: "review-votes",
      where: { voter: { equals: viewerId } },
      limit: 1000,
      depth: 0,
      overrideAccess: true,
    });
    voted = new Set(votes.docs.map((v) => idOf(v.review)));
  }
  return docs.map((d) => ({
    id: d.id,
    text: d.text,
    username: d.username,
    votes: d.votes ?? 0,
    reply: d.reply?.trim() || null,
    createdAt: d.createdAt,
    mine: viewerId !== null && idOf(d.author) === viewerId,
    voted: voted.has(d.id),
  }));
}

/** Adds a post, unless this account already posted too many today. */
export async function addReview(
  payload: Payload,
  authorId: number,
  input: ReviewInput,
  now = new Date(),
): Promise<{ ok: true; id: number } | { ok: false; error: "too-many" }> {
  const since = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();
  const { totalDocs } = await payload.count({
    collection: "reviews",
    where: {
      and: [
        { author: { equals: authorId } },
        { createdAt: { greater_than: since } },
      ],
    },
    overrideAccess: true,
  });
  if (totalDocs >= POSTS_PER_DAY) return { ok: false, error: "too-many" };
  const doc = await payload.create({
    collection: "reviews",
    data: {
      text: input.text,
      username: input.username,
      author: authorId,
      votes: 0,
    },
    overrideAccess: true,
    depth: 0,
  });
  return { ok: true, id: doc.id };
}

/** Agree with a post, or take the vote back. Returns the new count. */
export async function toggleVote(
  payload: Payload,
  reviewId: number,
  voterId: number,
): Promise<{ votes: number; voted: boolean } | null> {
  const review = await payload
    .findByID({
      collection: "reviews",
      id: reviewId,
      depth: 0,
      disableErrors: true,
      overrideAccess: true,
    })
    .catch(() => null);
  if (!review || review.hidden) return null;

  const { docs } = await payload.find({
    collection: "review-votes",
    where: {
      and: [{ review: { equals: reviewId } }, { voter: { equals: voterId } }],
    },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });
  let voted: boolean;
  if (docs[0]) {
    await payload.delete({
      collection: "review-votes",
      id: docs[0].id,
      overrideAccess: true,
    });
    voted = false;
  } else {
    try {
      await payload.create({
        collection: "review-votes",
        data: { review: reviewId, voter: voterId },
        overrideAccess: true,
      });
    } catch {
      // A double tap: the database already holds this vote.
    }
    voted = true;
  }
  // Count again rather than add one, so two taps at once can't drift.
  const { totalDocs: votes } = await payload.count({
    collection: "review-votes",
    where: { review: { equals: reviewId } },
    overrideAccess: true,
  });
  await payload.update({
    collection: "reviews",
    id: reviewId,
    data: { votes },
    overrideAccess: true,
    depth: 0,
  });
  return { votes, voted };
}

/** Removes a member's posts and votes (when their account is deleted). */
export async function removeMemberReviews(payload: Payload, memberId: number) {
  const { docs: votes } = await payload.find({
    collection: "review-votes",
    where: { voter: { equals: memberId } },
    limit: 1000,
    depth: 0,
    overrideAccess: true,
  });
  await payload.delete({
    collection: "review-votes",
    where: { voter: { equals: memberId } },
    overrideAccess: true,
  });
  const { docs: posts } = await payload.find({
    collection: "reviews",
    where: { author: { equals: memberId } },
    limit: 1000,
    depth: 0,
    overrideAccess: true,
  });
  const postIds = posts.map((p) => p.id);
  if (postIds.length) {
    await payload.delete({
      collection: "review-votes",
      where: { review: { in: postIds } },
      overrideAccess: true,
    });
    await payload.delete({
      collection: "reviews",
      where: { id: { in: postIds } },
      overrideAccess: true,
    });
  }
  // The posts they had voted for lose that vote.
  const touched = new Set(votes.map((v) => idOf(v.review)));
  for (const id of touched) {
    if (postIds.includes(id)) continue;
    const { totalDocs } = await payload.count({
      collection: "review-votes",
      where: { review: { equals: id } },
      overrideAccess: true,
    });
    await payload.update({
      collection: "reviews",
      id,
      data: { votes: totalDocs },
      overrideAccess: true,
      depth: 0,
    });
  }
}
