import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "payload"."enum_testers_signed_up_with" AS ENUM('email', 'apple', 'google');
  CREATE TABLE "payload"."sign_in_codes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL,
  	"code_hash" varchar NOT NULL,
  	"expires_at" timestamp(3) with time zone NOT NULL,
  	"attempts" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload"."testers" ADD COLUMN "account_saved_at" timestamp(3) with time zone;
  ALTER TABLE "payload"."testers" ADD COLUMN "signed_up_with" "payload"."enum_testers_signed_up_with";
  ALTER TABLE "payload"."testers" ADD COLUMN "apple_id" varchar;
  ALTER TABLE "payload"."testers" ADD COLUMN "google_id" varchar;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "sign_in_codes_id" integer;
  CREATE INDEX "sign_in_codes_email_idx" ON "payload"."sign_in_codes" USING btree ("email");
  CREATE INDEX "sign_in_codes_updated_at_idx" ON "payload"."sign_in_codes" USING btree ("updated_at");
  CREATE INDEX "sign_in_codes_created_at_idx" ON "payload"."sign_in_codes" USING btree ("created_at");
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_sign_in_codes_fk" FOREIGN KEY ("sign_in_codes_id") REFERENCES "payload"."sign_in_codes"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "testers_email_idx" ON "payload"."testers" USING btree ("email");
  CREATE INDEX "testers_apple_id_idx" ON "payload"."testers" USING btree ("apple_id");
  CREATE INDEX "testers_google_id_idx" ON "payload"."testers" USING btree ("google_id");
  CREATE INDEX "payload_locked_documents_rels_sign_in_codes_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("sign_in_codes_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."sign_in_codes" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "payload"."sign_in_codes" CASCADE;
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_sign_in_codes_fk";
  
  DROP INDEX "payload"."testers_email_idx";
  DROP INDEX "payload"."testers_apple_id_idx";
  DROP INDEX "payload"."testers_google_id_idx";
  DROP INDEX "payload"."payload_locked_documents_rels_sign_in_codes_id_idx";
  ALTER TABLE "payload"."testers" DROP COLUMN "account_saved_at";
  ALTER TABLE "payload"."testers" DROP COLUMN "signed_up_with";
  ALTER TABLE "payload"."testers" DROP COLUMN "apple_id";
  ALTER TABLE "payload"."testers" DROP COLUMN "google_id";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "sign_in_codes_id";
  DROP TYPE "payload"."enum_testers_signed_up_with";`)
}
