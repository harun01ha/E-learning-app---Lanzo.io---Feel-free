import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "payload"."enum_preorders_kind" AS ENUM('list', 'founding');
  CREATE TABLE "payload"."preorders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL,
  	"kind" "payload"."enum_preorders_kind" DEFAULT 'list' NOT NULL,
  	"founding_spot" numeric,
  	"source" varchar,
  	"country" varchar,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "preorders_id" integer;
  CREATE UNIQUE INDEX "preorders_email_idx" ON "payload"."preorders" USING btree ("email");
  CREATE UNIQUE INDEX "preorders_founding_spot_idx" ON "payload"."preorders" USING btree ("founding_spot");
  CREATE INDEX "preorders_updated_at_idx" ON "payload"."preorders" USING btree ("updated_at");
  CREATE INDEX "preorders_created_at_idx" ON "payload"."preorders" USING btree ("created_at");
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_preorders_fk" FOREIGN KEY ("preorders_id") REFERENCES "payload"."preorders"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_preorders_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("preorders_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."preorders" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "payload"."preorders" CASCADE;
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_preorders_fk";
  
  DROP INDEX "payload"."payload_locked_documents_rels_preorders_id_idx";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "preorders_id";
  DROP TYPE "payload"."enum_preorders_kind";`)
}
