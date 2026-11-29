import { randomBytes } from "crypto";

import type { CollectionConfig, PayloadRequest } from "payload";

import { isAdmin } from "../access";

/** A fresh secret for an invite link: 32 random characters, hard to guess. */
export function newInviteToken() {
  return randomBytes(24).toString("base64url");
}

// The site's own address, so the invite link opens the same site the admin is
// on (preview or live). NEXT_PUBLIC_SITE_URL wins once a real domain is set.
function siteOrigin(req: PayloadRequest) {
  const fixed = process.env.NEXT_PUBLIC_SITE_URL;
  if (fixed && !fixed.includes("localhost")) return fixed.replace(/\/$/, "");
  const host =
    req.headers?.get("x-forwarded-host") ?? req.headers?.get("host") ?? null;
  if (!host) return (fixed ?? "http://localhost:3000").replace(/\/$/, "");
  const proto =
    req.headers?.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

// Everyone who uses the student app: friends invited to the beta (personal
// invite link) and people who sign up in the iPhone app. Each account has a
// secret link token; it is what signs a phone in.
export const Testers: CollectionConfig = {
  slug: "testers",
  labels: { singular: "Member", plural: "Members" },
  admin: {
    group: "Beta",
    useAsTitle: "name",
    defaultColumns: ["name", "source", "plan", "active", "lastSignIn"],
    description:
      "Everyone with a Lanzo account. To invite a friend: add them, save, then copy their invite link and send it (WhatsApp is fine). People who sign up in the iPhone app appear here by themselves.",
  },
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (!data.token || data.newLink) data.token = newInviteToken();
        data.newLink = false;
        return data;
      },
    ],
  },
  fields: [
    {
      name: "name",
      type: "text",
      admin: {
        description:
          "People who sign up in the iPhone app may leave this empty.",
      },
    },
    {
      name: "source",
      label: "Joined through",
      type: "select",
      defaultValue: "invite",
      options: [
        { label: "Invite link", value: "invite" },
        { label: "iPhone app sign-up", value: "app" },
        { label: "Beta sign-up on the website", value: "web" },
      ],
      admin: { readOnly: true },
    },
    {
      name: "email",
      type: "email",
      index: true,
      admin: {
        description:
          "The email this person signs in with (checked with a 6-digit code), or the one Apple or Google gave us.",
      },
    },
    {
      type: "collapsible",
      label: "Sign-in",
      admin: {
        initCollapsed: true,
        description:
          "Filled in when the person saves their account with Apple, Google or email.",
      },
      fields: [
        {
          name: "accountSavedAt",
          label: "Account saved",
          type: "date",
          admin: {
            readOnly: true,
            date: { pickerAppearance: "dayAndTime" },
          },
        },
        {
          name: "signedUpWith",
          label: "Saved with",
          type: "select",
          options: [
            { label: "Email code", value: "email" },
            { label: "Apple", value: "apple" },
            { label: "Google", value: "google" },
          ],
          admin: { readOnly: true },
        },
        {
          name: "appleId",
          label: "Apple account id",
          type: "text",
          index: true,
          admin: { readOnly: true },
        },
        {
          name: "googleId",
          label: "Google account id",
          type: "text",
          index: true,
          admin: { readOnly: true },
        },
      ],
    },
    {
      name: "active",
      label: "Can sign in",
      type: "checkbox",
      defaultValue: true,
      admin: {
        description:
          "Untick to lock this friend out. Their link and their signed-in phones stop working.",
      },
    },
    {
      name: "plan",
      type: "select",
      defaultValue: "free",
      options: [
        { label: "Free", value: "free" },
        { label: "Premium", value: "premium" },
      ],
      admin: {
        description:
          "Premium opens every lesson for this person. Only matters once the premium locks are switched on.",
      },
    },
    {
      type: "collapsible",
      label: "Membership",
      admin: {
        initCollapsed: true,
        description:
          "Filled in by payments: Apple (through RevenueCat) or the website (through Paddle). You only need to change Plan to give someone Premium for free.",
      },
      fields: [
        {
          name: "billingSource",
          label: "Paid through",
          type: "select",
          options: [
            { label: "Apple (iPhone app)", value: "apple" },
            { label: "Web", value: "web" },
            { label: "Given by the team", value: "gift" },
          ],
        },
        {
          name: "billingStatus",
          label: "Status",
          type: "select",
          options: [
            { label: "Free trial (card given)", value: "trial" },
            { label: "Active", value: "active" },
            { label: "Cancelled (runs to the end date)", value: "cancelled" },
            { label: "Payment problem", value: "billing_issue" },
            { label: "Ended", value: "expired" },
          ],
        },
        {
          name: "billingProduct",
          label: "Product",
          type: "text",
          admin: { readOnly: true },
        },
        {
          name: "paddleCustomerId",
          label: "Paddle customer",
          type: "text",
          admin: {
            readOnly: true,
            description: "Set when this person pays on the website.",
          },
        },
        {
          name: "paddleSubscriptionId",
          label: "Paddle subscription",
          type: "text",
          index: true,
          admin: { readOnly: true },
        },
        {
          name: "premiumUntil",
          label: "Paid until",
          type: "date",
          admin: {
            date: { pickerAppearance: "dayAndTime" },
            description:
              "Apple or Paddle renews it. Empty with Plan = Premium means Premium with no end date.",
          },
        },
      ],
    },
    {
      name: "trialStartedAt",
      label: "Free trial started",
      type: "date",
      admin: {
        date: { pickerAppearance: "dayAndTime" },
        description:
          "The old no-card 7-day trial (removed 24 Nov 2026). Only set for people who started it before.",
      },
    },
    {
      name: "inviteLink",
      label: "Invite link",
      type: "text",
      virtual: true,
      admin: {
        readOnly: true,
        condition: (data) => Boolean(data?.token),
        description:
          "Send this link to this friend only: anyone who has it can open the app as them.",
      },
      hooks: {
        afterRead: [
          ({ siblingData, req }) =>
            siblingData?.token
              ? `${siteOrigin(req)}/join/${siblingData.token}`
              : undefined,
        ],
      },
    },
    {
      name: "copyInvite",
      type: "ui",
      admin: {
        condition: (data) => Boolean(data?.token),
        components: { Field: "@/cms/components/copy-invite#CopyInvite" },
      },
    },
    {
      name: "newLink",
      label: "Make a new link",
      type: "checkbox",
      virtual: true,
      admin: {
        condition: (data) => Boolean(data?.id),
        description:
          "Tick and save if the link was shared by mistake. The old link and the phones signed in with it stop working.",
      },
    },
    {
      name: "token",
      type: "text",
      index: true,
      admin: { hidden: true },
    },
    {
      name: "lastSeenAt",
      label: "Last seen in the app",
      type: "date",
      admin: {
        readOnly: true,
        date: { pickerAppearance: "dayAndTime" },
        description:
          "Updated about once a minute while this person has the app open.",
      },
    },
    {
      name: "lastSignIn",
      label: "Last opened the link",
      type: "date",
      admin: {
        readOnly: true,
        date: { pickerAppearance: "dayAndTime" },
      },
    },
  ],
};
