import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "payload"."lessons_blocks_knowledge_check_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"correct" boolean DEFAULT false,
  	"feedback" varchar
  );
  
  CREATE TABLE "payload"."lessons_blocks_knowledge_check" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"hint" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_lessons_v_blocks_knowledge_check_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"correct" boolean DEFAULT false,
  	"feedback" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_lessons_v_blocks_knowledge_check" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"hint" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "payload"."lessons_blocks_knowledge_check_options" ADD CONSTRAINT "lessons_blocks_knowledge_check_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."lessons_blocks_knowledge_check"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."lessons_blocks_knowledge_check" ADD CONSTRAINT "lessons_blocks_knowledge_check_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."lessons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_blocks_knowledge_check_options" ADD CONSTRAINT "_lessons_v_blocks_knowledge_check_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_lessons_v_blocks_knowledge_check"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_blocks_knowledge_check" ADD CONSTRAINT "_lessons_v_blocks_knowledge_check_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_lessons_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "lessons_blocks_knowledge_check_options_order_idx" ON "payload"."lessons_blocks_knowledge_check_options" USING btree ("_order");
  CREATE INDEX "lessons_blocks_knowledge_check_options_parent_id_idx" ON "payload"."lessons_blocks_knowledge_check_options" USING btree ("_parent_id");
  CREATE INDEX "lessons_blocks_knowledge_check_options_locale_idx" ON "payload"."lessons_blocks_knowledge_check_options" USING btree ("_locale");
  CREATE INDEX "lessons_blocks_knowledge_check_order_idx" ON "payload"."lessons_blocks_knowledge_check" USING btree ("_order");
  CREATE INDEX "lessons_blocks_knowledge_check_parent_id_idx" ON "payload"."lessons_blocks_knowledge_check" USING btree ("_parent_id");
  CREATE INDEX "lessons_blocks_knowledge_check_path_idx" ON "payload"."lessons_blocks_knowledge_check" USING btree ("_path");
  CREATE INDEX "lessons_blocks_knowledge_check_locale_idx" ON "payload"."lessons_blocks_knowledge_check" USING btree ("_locale");
  CREATE INDEX "_lessons_v_blocks_knowledge_check_options_order_idx" ON "payload"."_lessons_v_blocks_knowledge_check_options" USING btree ("_order");
  CREATE INDEX "_lessons_v_blocks_knowledge_check_options_parent_id_idx" ON "payload"."_lessons_v_blocks_knowledge_check_options" USING btree ("_parent_id");
  CREATE INDEX "_lessons_v_blocks_knowledge_check_options_locale_idx" ON "payload"."_lessons_v_blocks_knowledge_check_options" USING btree ("_locale");
  CREATE INDEX "_lessons_v_blocks_knowledge_check_order_idx" ON "payload"."_lessons_v_blocks_knowledge_check" USING btree ("_order");
  CREATE INDEX "_lessons_v_blocks_knowledge_check_parent_id_idx" ON "payload"."_lessons_v_blocks_knowledge_check" USING btree ("_parent_id");
  CREATE INDEX "_lessons_v_blocks_knowledge_check_path_idx" ON "payload"."_lessons_v_blocks_knowledge_check" USING btree ("_path");
  CREATE INDEX "_lessons_v_blocks_knowledge_check_locale_idx" ON "payload"."_lessons_v_blocks_knowledge_check" USING btree ("_locale");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "payload"."lessons_blocks_knowledge_check_options" CASCADE;
  DROP TABLE "payload"."lessons_blocks_knowledge_check" CASCADE;
  DROP TABLE "payload"."_lessons_v_blocks_knowledge_check_options" CASCADE;
  DROP TABLE "payload"."_lessons_v_blocks_knowledge_check" CASCADE;`)
}
