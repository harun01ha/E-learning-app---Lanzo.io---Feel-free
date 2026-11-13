import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "payload"."testers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar,
  	"active" boolean DEFAULT true,
  	"token" varchar,
  	"last_sign_in" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "testers_id" integer;
  CREATE INDEX "testers_token_idx" ON "payload"."testers" USING btree ("token");
  CREATE INDEX "testers_updated_at_idx" ON "payload"."testers" USING btree ("updated_at");
  CREATE INDEX "testers_created_at_idx" ON "payload"."testers" USING btree ("created_at");
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testers_fk" FOREIGN KEY ("testers_id") REFERENCES "payload"."testers"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_testers_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("testers_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."testers" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "payload"."testers" CASCADE;
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_testers_fk";
  
  DROP INDEX "payload"."payload_locked_documents_rels_testers_id_idx";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "testers_id";`)
}
