import { parse as parseYaml } from "yaml";

/**
 * A reward pack (content/packs/<slug>.yaml): useful files a learner unlocks
 * by confirming the action in one lesson. The files themselves live in
 * content/packs/files/ and are uploaded to Media by Import drafts.
 */
export type PackItemSpec = {
  title: string;
  kind: "spreadsheet" | "template" | "checklist" | "guide";
  description?: string;
  file: string;
};

export type PackSpec = {
  slug: string;
  title: string;
  summary?: string;
  route?: string;
  /** Slug of the lesson whose confirmed action unlocks the pack. */
  unlockedBy: string;
  items: PackItemSpec[];
};

const KINDS = ["spreadsheet", "template", "checklist", "guide"] as const;
const FILE_TYPES = [".xlsx", ".docx", ".csv", ".pdf"];

export function parsePack(source: string, file = "pack.yaml"): PackSpec {
  const raw = (parseYaml(source) ?? {}) as Record<string, unknown>;
  const fail = (message: string): never => {
    throw new Error(`${file}: ${message}`);
  };
  if (typeof raw.slug !== "string" || !raw.slug) fail("needs a slug");
  if (typeof raw.title !== "string" || !raw.title) fail("needs a title");
  if (typeof raw.unlockedBy !== "string" || !raw.unlockedBy)
    fail("needs unlockedBy: the lesson slug whose action unlocks it");
  const items = (Array.isArray(raw.items) ? raw.items : []).map(
    (x: Record<string, unknown>, i): PackItemSpec => {
      const where = `item ${i + 1}`;
      if (typeof x.title !== "string" || !x.title)
        fail(`${where} needs a title`);
      if (!KINDS.includes(x.kind as PackItemSpec["kind"]))
        fail(`${where}: kind must be one of ${KINDS.join(", ")}`);
      const name = String(x.file ?? "");
      if (!FILE_TYPES.some((ext) => name.toLowerCase().endsWith(ext)))
        fail(`${where}: file must be ${FILE_TYPES.join(", ")}`);
      return {
        title: String(x.title),
        kind: x.kind as PackItemSpec["kind"],
        description: x.description ? String(x.description) : undefined,
        file: name,
      };
    },
  );
  if (!items.length) fail("needs at least one item");
  return {
    slug: String(raw.slug),
    title: String(raw.title),
    summary: raw.summary ? String(raw.summary) : undefined,
    route: raw.route ? String(raw.route) : undefined,
    unlockedBy: String(raw.unlockedBy),
    items,
  };
}
