import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
// Hand-edited: posts and votes are removed with the account (or post) they belong to, instead of "set null", which these required columns would refuse.

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "payload"."reviews" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"username" varchar NOT NULL,
  	"author_id" integer NOT NULL,
  	"votes" numeric DEFAULT 0,
  	"hidden" boolean DEFAULT false,
  	"reply" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."review_votes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"review_id" integer NOT NULL,
  	"voter_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "reviews_id" integer;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "review_votes_id" integer;
  ALTER TABLE "payload"."reviews" ADD CONSTRAINT "reviews_author_id_testers_id_fk" FOREIGN KEY ("author_id") REFERENCES "payload"."testers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."review_votes" ADD CONSTRAINT "review_votes_review_id_reviews_id_fk" FOREIGN KEY ("review_id") REFERENCES "payload"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."review_votes" ADD CONSTRAINT "review_votes_voter_id_testers_id_fk" FOREIGN KEY ("voter_id") REFERENCES "payload"."testers"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "reviews_author_idx" ON "payload"."reviews" USING btree ("author_id");
  CREATE INDEX "reviews_votes_idx" ON "payload"."reviews" USING btree ("votes");
  CREATE INDEX "reviews_updated_at_idx" ON "payload"."reviews" USING btree ("updated_at");
  CREATE INDEX "reviews_created_at_idx" ON "payload"."reviews" USING btree ("created_at");
  CREATE INDEX "review_votes_review_idx" ON "payload"."review_votes" USING btree ("review_id");
  CREATE INDEX "review_votes_voter_idx" ON "payload"."review_votes" USING btree ("voter_id");
  CREATE INDEX "review_votes_updated_at_idx" ON "payload"."review_votes" USING btree ("updated_at");
  CREATE INDEX "review_votes_created_at_idx" ON "payload"."review_votes" USING btree ("created_at");
  CREATE UNIQUE INDEX "review_voter_idx" ON "payload"."review_votes" USING btree ("review_id","voter_id");
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "payload"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_review_votes_fk" FOREIGN KEY ("review_votes_id") REFERENCES "payload"."review_votes"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_reviews_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("reviews_id");
  CREATE INDEX "payload_locked_documents_rels_review_votes_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("review_votes_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."review_votes" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "payload"."reviews" CASCADE;
  DROP TABLE "payload"."review_votes" CASCADE;
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_reviews_fk";
  
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_review_votes_fk";
  
  DROP INDEX "payload"."payload_locked_documents_rels_reviews_id_idx";
  DROP INDEX "payload"."payload_locked_documents_rels_review_votes_id_idx";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "reviews_id";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "review_votes_id";`)
}
