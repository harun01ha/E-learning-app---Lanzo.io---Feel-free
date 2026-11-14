// Server only: uses the admin secret, never import this from a client component.
import { createHmac, timingSafeEqual } from "crypto";

/** The header our download route sends when it fetches a pack file for a learner. */
export const DOWNLOAD_HEADER = "x-lanzo-download";

/** A key derived from the server secret, so only our own server can send it. */
export function downloadKey(secret = process.env.PAYLOAD_SECRET) {
  if (!secret) throw new Error("PAYLOAD_SECRET is not set");
  return createHmac("sha256", secret).update("pack-download").digest("hex");
}

/** Whether a request carries our server's download key. */
export function hasDownloadKey(headers: Headers, secret?: string) {
  const given = headers.get(DOWNLOAD_HEADER);
  if (!given) return false;
  const expected = Buffer.from(downloadKey(secret));
  const value = Buffer.from(given);
  return expected.length === value.length && timingSafeEqual(expected, value);
}

/**
 * The name a learner sees when a pack file lands in their Downloads: the
 * file's title in the app plus its type, for example "Brand outreach
 * tracker.xlsx". Characters that phones or computers refuse in file names
 * are dropped.
 */
export function friendlyFileName(title: string, filename: string) {
  const ext = filename.includes(".")
    ? filename.split(".").pop()!.toLowerCase()
    : "";
  const base =
    title
      .replace(/[\\/:*?"<>|\u0000-\u001f]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 80) || "Lanzo file";
  return ext ? `${base}.${ext}` : base;
}

/** A Content-Disposition header that works with spaces and accents. */
export function attachmentHeader(name: string) {
  const ascii = name.replace(/[^\x20-\x7e]/g, "").replace(/"/g, "");
  return `attachment; filename="${ascii || "download"}"; filename*=UTF-8''${encodeURIComponent(name)}`;
}
