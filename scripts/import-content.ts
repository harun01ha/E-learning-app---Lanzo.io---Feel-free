// Local use: npm run content:import [folder]
// Loads lesson drafts from content/ (or the given folder) into the CMS.
import path from "path";

import config from "@payload-config";
import { getPayload } from "payload";

import { importContent } from "@/cms/import/import-content";

const dir = path.resolve(process.argv[2] ?? "content");
const payload = await getPayload({ config });
const report = await importContent(payload, dir);
console.log(
  `Created ${report.created.length}, updated ${report.updated.length}, warnings ${report.warnings.length}`,
);
for (const line of [
  ...report.created.map((c) => `+ ${c}`),
  ...report.updated.map((u) => `~ ${u}`),
  ...report.warnings.map((w) => `! ${w}`),
]) {
  console.log(line);
}
process.exit(0);
