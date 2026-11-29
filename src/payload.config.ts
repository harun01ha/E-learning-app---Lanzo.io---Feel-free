import path from "path";
import { fileURLToPath } from "url";

import { postgresAdapter } from "@payloadcms/db-postgres";
import { nodemailerAdapter } from "@payloadcms/email-nodemailer";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { buildConfig } from "payload";
import sharp from "sharp";

import { BusinessModels } from "@/cms/collections/business-models";
import { editorFeatures } from "@/cms/editor";
import { Categories } from "@/cms/collections/categories";
import { LearnerProgress } from "@/cms/collections/learner-progress";
import { Lessons } from "@/cms/collections/lessons";
import { Media } from "@/cms/collections/media";
import { Modules } from "@/cms/collections/modules";
import { Packs } from "@/cms/collections/packs";
import { Phases } from "@/cms/collections/phases";
import { Preorders } from "@/cms/collections/preorders";
import { Reviews, ReviewVotes } from "@/cms/collections/reviews";
import { Resources } from "@/cms/collections/resources";
import { Roadmaps } from "@/cms/collections/roadmaps";
import { SignInCodes } from "@/cms/collections/sign-in-codes";
import { Testers } from "@/cms/collections/testers";
import { Tools } from "@/cms/collections/tools";
import { Users } from "@/cms/collections/users";
import { importContentEndpoint } from "@/cms/endpoints/import-content";
import { liveStatsEndpoint } from "@/cms/endpoints/live-stats";
import { resolveDbConnection } from "@/lib/db/connection";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const db = resolveDbConnection(process.env);

// Admin emails ("forgot password"). Any mail account that offers SMTP works,
// for example a Gmail address with an app password. Without these settings
// Payload only writes the email to the server log.
const smtp = process.env.SMTP_HOST
  ? nodemailerAdapter({
      defaultFromAddress: process.env.SMTP_FROM || process.env.SMTP_USER || "",
      defaultFromName: "Lanzo",
      transportOptions: {
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 465),
        secure: Number(process.env.SMTP_PORT || 465) === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      },
    })
  : undefined;

// The websites the content admin is used from. A logged-in admin's cookie is
// only accepted from these, so another site can't act as the admin.
const adminOrigins = [
  "https://lanzo.io",
  "https://www.lanzo.io",
  "https://online-business-app.vercel.app",
  process.env.NEXT_PUBLIC_SITE_URL,
  process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`,
  process.env.VERCEL_BRANCH_URL && `https://${process.env.VERCEL_BRANCH_URL}`,
  process.env.NODE_ENV !== "production" && "http://localhost:3000",
]
  .filter((o): o is string => Boolean(o))
  .map((o) => o.replace(/\/$/, ""));

export default buildConfig({
  csrf: [...new Set(adminOrigins)],
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: " | Lanzo" },
    // No Gravatar: it would send a hash of the admin email to a third party.
    avatar: "default",
    components: {
      beforeDashboard: [
        "@/cms/components/live-dashboard#LiveDashboard",
        "@/cms/components/users-overview#UsersOverview",
      ],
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
    Packs,
    Resources,
    Tools,
    Media,
    Testers,
    LearnerProgress,
    Preorders,
    Reviews,
    ReviewVotes,
    SignInCodes,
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
  endpoints: [importContentEndpoint, liveStatsEndpoint],
  email: smtp,
  editor: lexicalEditor({ features: editorFeatures }),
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
  plugins: [
    // Lesson images and files live in Vercel Blob. Vercel sets
    // BLOB_READ_WRITE_TOKEN when a Blob store is connected to the project.
    // Without the token (local development) files stay on local disk.
    vercelBlobStorage({
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      // Same database columns with or without the token, so migrations
      // match across local and production.
      alwaysInsertFields: true,
      // No random suffix: with it, each resized copy got a new name in Blob
      // but kept its old name in the database, so those links broke. Payload
      // already renames a file whose name is taken (photo-1.png).
      addRandomSuffix: false,
      // Upload straight from the browser to Blob, skipping Vercel's 4.5 MB
      // request limit for server functions.
      clientUploads: true,
    }),
  ],
  // We read content through Payload directly, so the GraphQL API stays off.
  graphQL: { disable: true },
  telemetry: false,
});
