/**
 * Cost and fee texts carry "[verify]" so the team knows to re-check them
 * before launch. Learners should never see the tag.
 */
export function withoutReviewTags(text: string): string {
  return text
    .replace(/\s*\[verify\]/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}
