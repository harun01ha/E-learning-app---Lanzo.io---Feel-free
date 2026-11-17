// Local use: PUBLISH=1 npm run content:import [folder]
// Loads lesson drafts from content/ (or the given folder) into the CMS.
// --publish also publishes what the routes use, so it shows in the app.
import path from "path";

import config from "@payload-config";
import { getPayload } from "payload";

import { importContent } from "@/cms/import/import-content";

const args = process.argv.slice(2);
// `payload run` swallows flags, so PUBLISH=1 works too.
const publish = args.includes("--publish") || process.env.PUBLISH === "1";
const dir = path.resolve(args.find((a) => !a.startsWith("--")) ?? "content");
const payload = await getPayload({ config });
const report = await importContent(payload, dir, { publish });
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
