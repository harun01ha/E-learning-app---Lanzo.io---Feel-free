import path from "path";
import { fileURLToPath } from "url";

import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import sharp from "sharp";

import { Users } from "@/cms/collections/users";
import { resolveDbConnection } from "@/lib/db/connection";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const db = resolveDbConnection(process.env);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: " | Online Business App" },
    // No Gravatar: it would send a hash of the admin email to a third party.
    avatar: "default",
  },
  collections: [Users],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET ?? "",
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  db: postgresAdapter({
    pool: {
      connectionString: db?.connectionString ?? "",
      ssl: db?.ssl,
      max: 5,
    },
    // Keep CMS tables in their own "payload" schema, away from app tables
    // and away from Supabase's public API, which only exposes "public".
    schemaName: "payload",
    // Schema changes only ever happen through migration files in the repo,
    // applied by `npm run vercel-build` on production deploys.
    push: false,
    migrationDir: path.resolve(dirname, "migrations"),
  }),
  sharp,
  // We read content through Payload directly, so the GraphQL API stays off.
  graphQL: { disable: true },
  telemetry: false,
});
