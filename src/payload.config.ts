import path from "path";
import { fileURLToPath } from "url";

import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import sharp from "sharp";

import { BusinessModels } from "@/cms/collections/business-models";
import { Categories } from "@/cms/collections/categories";
import { Lessons } from "@/cms/collections/lessons";
import { Media } from "@/cms/collections/media";
import { Modules } from "@/cms/collections/modules";
import { Phases } from "@/cms/collections/phases";
import { Resources } from "@/cms/collections/resources";
import { Roadmaps } from "@/cms/collections/roadmaps";
import { Tools } from "@/cms/collections/tools";
import { Users } from "@/cms/collections/users";
import { importContentEndpoint } from "@/cms/endpoints/import-content";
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
    components: {
      afterDashboard: [
        "@/cms/components/import-content-button#ImportContentButton",
      ],
    },
  },
  collections: [
    Categories,
    BusinessModels,
    Roadmaps,
    Phases,
    Modules,
    Lessons,
    Resources,
    Tools,
    Media,
    Users,
  ],
  // English first; the other languages are ready for later translations.
  // An untranslated field shows the English text.
  localization: {
    locales: [
      { code: "en", label: "English" },
      { code: "es", label: "Español" },
      { code: "zh", label: "中文" },
      { code: "ru", label: "Русский" },
    ],
    defaultLocale: "en",
    fallback: true,
  },
  endpoints: [importContentEndpoint],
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
