import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "payload"."enum_packs_items_kind" AS ENUM('spreadsheet', 'template', 'checklist', 'guide');
  CREATE TYPE "payload"."enum_packs_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__packs_v_version_items_kind" AS ENUM('spreadsheet', 'template', 'checklist', 'guide');
  CREATE TYPE "payload"."enum__packs_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__packs_v_published_locale" AS ENUM('en', 'es', 'zh', 'ru');
  CREATE TABLE "payload"."packs_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "payload"."enum_packs_items_kind",
  	"file_id" integer
  );
  
  CREATE TABLE "payload"."packs_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."packs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"unlocked_by_id" integer,
  	"route" varchar,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_packs_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."packs_locales" (
  	"title" varchar,
  	"summary" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_packs_v_version_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "payload"."enum__packs_v_version_items_kind",
  	"file_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_packs_v_version_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_packs_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_unlocked_by_id" integer,
  	"version_route" varchar,
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__packs_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "payload"."enum__packs_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "payload"."_packs_v_locales" (
  	"version_title" varchar,
  	"version_summary" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "payload"."tools" ADD COLUMN "affiliate_url" varchar;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "packs_id" integer;
  ALTER TABLE "payload"."packs_items" ADD CONSTRAINT "packs_items_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."packs_items" ADD CONSTRAINT "packs_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."packs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."packs_items_locales" ADD CONSTRAINT "packs_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."packs_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."packs" ADD CONSTRAINT "packs_unlocked_by_id_lessons_id_fk" FOREIGN KEY ("unlocked_by_id") REFERENCES "payload"."lessons"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."packs_locales" ADD CONSTRAINT "packs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."packs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_packs_v_version_items" ADD CONSTRAINT "_packs_v_version_items_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_packs_v_version_items" ADD CONSTRAINT "_packs_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_packs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_packs_v_version_items_locales" ADD CONSTRAINT "_packs_v_version_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_packs_v_version_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_packs_v" ADD CONSTRAINT "_packs_v_parent_id_packs_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."packs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_packs_v" ADD CONSTRAINT "_packs_v_version_unlocked_by_id_lessons_id_fk" FOREIGN KEY ("version_unlocked_by_id") REFERENCES "payload"."lessons"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_packs_v_locales" ADD CONSTRAINT "_packs_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_packs_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "packs_items_order_idx" ON "payload"."packs_items" USING btree ("_order");
  CREATE INDEX "packs_items_parent_id_idx" ON "payload"."packs_items" USING btree ("_parent_id");
  CREATE INDEX "packs_items_file_idx" ON "payload"."packs_items" USING btree ("file_id");
  CREATE UNIQUE INDEX "packs_items_locales_locale_parent_id_unique" ON "payload"."packs_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "packs_items_locales_parent_id_idx" ON "payload"."packs_items_locales" USING btree ("_parent_id");
  CREATE INDEX "packs_unlocked_by_idx" ON "payload"."packs" USING btree ("unlocked_by_id");
  CREATE UNIQUE INDEX "packs_slug_idx" ON "payload"."packs" USING btree ("slug");
  CREATE INDEX "packs_updated_at_idx" ON "payload"."packs" USING btree ("updated_at");
  CREATE INDEX "packs_created_at_idx" ON "payload"."packs" USING btree ("created_at");
  CREATE INDEX "packs__status_idx" ON "payload"."packs" USING btree ("_status");
  CREATE UNIQUE INDEX "packs_locales_locale_parent_id_unique" ON "payload"."packs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "packs_locales_parent_id_idx" ON "payload"."packs_locales" USING btree ("_parent_id");
  CREATE INDEX "_packs_v_version_items_order_idx" ON "payload"."_packs_v_version_items" USING btree ("_order");
  CREATE INDEX "_packs_v_version_items_parent_id_idx" ON "payload"."_packs_v_version_items" USING btree ("_parent_id");
  CREATE INDEX "_packs_v_version_items_file_idx" ON "payload"."_packs_v_version_items" USING btree ("file_id");
  CREATE UNIQUE INDEX "_packs_v_version_items_locales_locale_parent_id_unique" ON "payload"."_packs_v_version_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_packs_v_version_items_locales_parent_id_idx" ON "payload"."_packs_v_version_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_packs_v_parent_idx" ON "payload"."_packs_v" USING btree ("parent_id");
  CREATE INDEX "_packs_v_version_version_unlocked_by_idx" ON "payload"."_packs_v" USING btree ("version_unlocked_by_id");
  CREATE INDEX "_packs_v_version_version_slug_idx" ON "payload"."_packs_v" USING btree ("version_slug");
  CREATE INDEX "_packs_v_version_version_updated_at_idx" ON "payload"."_packs_v" USING btree ("version_updated_at");
  CREATE INDEX "_packs_v_version_version_created_at_idx" ON "payload"."_packs_v" USING btree ("version_created_at");
  CREATE INDEX "_packs_v_version_version__status_idx" ON "payload"."_packs_v" USING btree ("version__status");
  CREATE INDEX "_packs_v_created_at_idx" ON "payload"."_packs_v" USING btree ("created_at");
  CREATE INDEX "_packs_v_updated_at_idx" ON "payload"."_packs_v" USING btree ("updated_at");
  CREATE INDEX "_packs_v_snapshot_idx" ON "payload"."_packs_v" USING btree ("snapshot");
  CREATE INDEX "_packs_v_published_locale_idx" ON "payload"."_packs_v" USING btree ("published_locale");
  CREATE INDEX "_packs_v_latest_idx" ON "payload"."_packs_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_packs_v_locales_locale_parent_id_unique" ON "payload"."_packs_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_packs_v_locales_parent_id_idx" ON "payload"."_packs_v_locales" USING btree ("_parent_id");
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_packs_fk" FOREIGN KEY ("packs_id") REFERENCES "payload"."packs"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_packs_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("packs_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."packs_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."packs_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."packs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."packs_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_packs_v_version_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_packs_v_version_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_packs_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_packs_v_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "payload"."packs_items" CASCADE;
  DROP TABLE "payload"."packs_items_locales" CASCADE;
  DROP TABLE "payload"."packs" CASCADE;
  DROP TABLE "payload"."packs_locales" CASCADE;
  DROP TABLE "payload"."_packs_v_version_items" CASCADE;
  DROP TABLE "payload"."_packs_v_version_items_locales" CASCADE;
  DROP TABLE "payload"."_packs_v" CASCADE;
  DROP TABLE "payload"."_packs_v_locales" CASCADE;
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_packs_fk";
  
  DROP INDEX "payload"."payload_locked_documents_rels_packs_id_idx";
  ALTER TABLE "payload"."tools" DROP COLUMN "affiliate_url";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "packs_id";
  DROP TYPE "payload"."enum_packs_items_kind";
  DROP TYPE "payload"."enum_packs_status";
  DROP TYPE "payload"."enum__packs_v_version_items_kind";
  DROP TYPE "payload"."enum__packs_v_version_status";
  DROP TYPE "payload"."enum__packs_v_published_locale";`)
}
