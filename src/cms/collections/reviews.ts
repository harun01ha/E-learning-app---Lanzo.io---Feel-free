import type { CollectionConfig } from "payload";

import { isAdmin } from "../access";

// The public request board at lanzo.io/review: members post what they want
// from Lanzo (a request or a review) under a username, and vote for the
// posts they agree with. Only the app's own API writes here; in the admin
// you can hide a post (it disappears from the page) or delete it.
export const Reviews: CollectionConfig = {
  slug: "reviews",
  labels: { singular: "Request or review", plural: "Requests and reviews" },
  admin: {
    group: "Community",
    useAsTitle: "text",
    defaultColumns: ["text", "username", "votes", "hidden", "createdAt"],
    description:
      'What members posted on lanzo.io/review, with their votes. Tick "Hidden" to take a post off the page.',
  },
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  defaultSort: "-votes",
  fields: [
    {
      name: "text",
      label: "Request or review",
      type: "textarea",
      required: true,
      maxLength: 500,
    },
    { name: "username", type: "text", required: true, maxLength: 30 },
    {
      name: "author",
      type: "relationship",
      relationTo: "testers",
      required: true,
      index: true,
      admin: {
        readOnly: true,
        description: "The Lanzo account that posted it.",
      },
    },
    {
      name: "votes",
      type: "number",
      defaultValue: 0,
      index: true,
      admin: {
        readOnly: true,
        description: "People who agree. Updated by the page.",
      },
    },
    {
      name: "hidden",
      type: "checkbox",
      defaultValue: false,
      admin: { description: "Hidden posts don't show on the page." },
    },
    {
      name: "reply",
      label: "Lanzo's reply",
      type: "textarea",
      maxLength: 500,
      admin: {
        description:
          'Optional. Shown under the post as "Lanzo team", for example "Planned" or "Done in the last update".',
      },
    },
  ],
};

// One row per person per post, so each person can agree with a post once.
export const ReviewVotes: CollectionConfig = {
  slug: "review-votes",
  labels: { singular: "Vote", plural: "Votes" },
  admin: { group: "Community", hidden: true },
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  indexes: [{ fields: ["review", "voter"], unique: true }],
  fields: [
    {
      name: "review",
      type: "relationship",
      relationTo: "reviews",
      required: true,
      index: true,
    },
    {
      name: "voter",
      type: "relationship",
      relationTo: "testers",
      required: true,
      index: true,
    },
  ],
};
