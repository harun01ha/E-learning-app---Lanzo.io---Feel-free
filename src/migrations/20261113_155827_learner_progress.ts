import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "payload"."learner_progress" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"owner" varchar NOT NULL,
  	"tester_id" integer,
  	"route" varchar,
  	"lessons_done" numeric,
  	"actions_done" numeric,
  	"checks_right" numeric,
  	"last_active" timestamp(3) with time zone,
  	"data" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "learner_progress_id" integer;
  ALTER TABLE "payload"."learner_progress" ADD CONSTRAINT "learner_progress_tester_id_testers_id_fk" FOREIGN KEY ("tester_id") REFERENCES "payload"."testers"("id") ON DELETE set null ON UPDATE no action;
  CREATE UNIQUE INDEX "learner_progress_owner_idx" ON "payload"."learner_progress" USING btree ("owner");
  CREATE INDEX "learner_progress_tester_idx" ON "payload"."learner_progress" USING btree ("tester_id");
  CREATE INDEX "learner_progress_updated_at_idx" ON "payload"."learner_progress" USING btree ("updated_at");
  CREATE INDEX "learner_progress_created_at_idx" ON "payload"."learner_progress" USING btree ("created_at");
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_learner_progress_fk" FOREIGN KEY ("learner_progress_id") REFERENCES "payload"."learner_progress"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_learner_progress_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("learner_progress_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."learner_progress" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "payload"."learner_progress" CASCADE;
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_learner_progress_fk";
  
  DROP INDEX "payload"."payload_locked_documents_rels_learner_progress_id_idx";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "learner_progress_id";`)
}
