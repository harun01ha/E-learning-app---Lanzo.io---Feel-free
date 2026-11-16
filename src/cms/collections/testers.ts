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

// Friends testing the student app before public launch. Each one gets a
// personal invite link; opening it signs them in on that phone.
export const Testers: CollectionConfig = {
  slug: "testers",
  admin: {
    group: "Beta",
    useAsTitle: "name",
    defaultColumns: ["name", "active", "lastSignIn"],
    description:
      "Add a friend, save, then copy their invite link and send it to them (WhatsApp is fine). Opening the link signs them in to the app.",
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
    { name: "name", type: "text", required: true },
    {
      name: "email",
      type: "email",
      admin: { description: "Optional. Only for your own records for now." },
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
      name: "trialStartedAt",
      label: "Free trial started",
      type: "date",
      admin: {
        date: { pickerAppearance: "dayAndTime" },
        description:
          "Set when the person starts their 7-day trial in the app. Clear it to let them try again.",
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
