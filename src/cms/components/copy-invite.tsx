"use client";

import { useFormFields } from "@payloadcms/ui";
import { useState } from "react";

// Under a tester's invite link in the admin: one tap copies it, another
// opens WhatsApp with a short message ready to send.
export function CopyInvite() {
  const link = useFormFields(([fields]) => fields.inviteLink?.value) as
    string | undefined;
  const name = useFormFields(([fields]) => fields.name?.value) as
    string | undefined;
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  if (!link) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
    window.setTimeout(() => setCopied("idle"), 2500);
  };
  const message = `Hi${name ? ` ${name.split(" ")[0]}` : ""}! Here's your personal invite to try Lanzo. Open it on your phone: ${link}`;

  return (
    <div
      style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}
    >
      <button
        type="button"
        className="btn btn--style-primary btn--size-small"
        onClick={copy}
      >
        {copied === "done"
          ? "Copied ✓"
          : copied === "failed"
            ? "Couldn't copy: select the link above"
            : "Copy invite link"}
      </button>
      <a
        className="btn btn--style-secondary btn--size-small"
        href={`https://wa.me/?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noreferrer"
      >
        Send on WhatsApp
      </a>
      <span role="status" style={{ position: "absolute", left: -9999 }}>
        {copied === "done" ? "Invite link copied" : ""}
      </span>
    </div>
  );
}
