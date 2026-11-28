"use client";

import { useState } from "react";
import { useT } from "@/components/app/i18n";

/** Finds the invite code in a pasted link like https://…/join/<code>. */
export function inviteToken(text: string): string | null {
  const match = text.trim().match(/(?:^|\/join\/)([A-Za-z0-9_-]{20,})\/?$/);
  return match ? match[1] : null;
}

/**
 * Sign in by pasting the invite link. Needed when Lanzo runs from the home
 * screen: on an iPhone it doesn't share the sign-in with Safari, and a link
 * tapped in WhatsApp always opens in the browser.
 */
export function InviteLinkForm({
  label = "Have an invite link? Paste it here",
}: {
  label?: string;
}) {
  const t = useT();
  const [value, setValue] = useState("");
  const [wrong, setWrong] = useState(false);
  return (
    <form
      className="mt-6"
      onSubmit={(e) => {
        e.preventDefault();
        const token = inviteToken(value);
        if (!token) return setWrong(true);
        // A full page load: /join sets the sign-in cookie on the server.
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.assign(`/join/${token}`);
      }}
    >
      <label htmlFor="invite" className="font-semibold">
        {t(label)}
      </label>
      <input
        id="invite"
        type="text"
        inputMode="url"
        autoComplete="off"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setWrong(false);
        }}
        placeholder="https://…/join/…"
        aria-invalid={wrong}
        aria-describedby={wrong ? "invite-error" : undefined}
        className="bg-card focus-visible:ring-ring/50 mt-2 h-12 w-full rounded-2xl border px-4 text-base outline-none focus-visible:ring-[3px]"
      />
      {wrong && (
        <p id="invite-error" className="text-mistake-ink mt-2 text-sm">
          {t(
            "That doesn't look like an invite link. Copy the whole link from your message and try again.",
          )}
        </p>
      )}
      <button
        type="submit"
        className="bg-primary text-primary-foreground focus-visible:ring-ring/50 mt-3 inline-flex h-13 w-full items-center justify-center rounded-full px-6 font-semibold outline-none focus-visible:ring-[3px]"
      >
        {t("Sign in")}
      </button>
    </form>
  );
}
