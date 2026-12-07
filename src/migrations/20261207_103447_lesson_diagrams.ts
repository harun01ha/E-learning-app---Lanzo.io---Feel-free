import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "payload"."enum_lessons_blocks_diagram_kind" AS ENUM('flow', 'compare', 'split');
  CREATE TYPE "payload"."enum__lessons_v_blocks_diagram_kind" AS ENUM('flow', 'compare', 'split');
  CREATE TABLE "payload"."lessons_blocks_diagram_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"a" varchar,
  	"b" varchar,
  	"value" numeric
  );
  
  CREATE TABLE "payload"."lessons_blocks_diagram" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "payload"."enum_lessons_blocks_diagram_kind" DEFAULT 'flow',
  	"title" varchar,
  	"column_a" varchar,
  	"column_b" varchar,
  	"caption" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_lessons_v_blocks_diagram_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"a" varchar,
  	"b" varchar,
  	"value" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_lessons_v_blocks_diagram" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "payload"."enum__lessons_v_blocks_diagram_kind" DEFAULT 'flow',
  	"title" varchar,
  	"column_a" varchar,
  	"column_b" varchar,
  	"caption" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "payload"."lessons_blocks_diagram_items" ADD CONSTRAINT "lessons_blocks_diagram_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."lessons_blocks_diagram"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."lessons_blocks_diagram" ADD CONSTRAINT "lessons_blocks_diagram_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."lessons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_blocks_diagram_items" ADD CONSTRAINT "_lessons_v_blocks_diagram_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_lessons_v_blocks_diagram"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_blocks_diagram" ADD CONSTRAINT "_lessons_v_blocks_diagram_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_lessons_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "lessons_blocks_diagram_items_order_idx" ON "payload"."lessons_blocks_diagram_items" USING btree ("_order");
  CREATE INDEX "lessons_blocks_diagram_items_parent_id_idx" ON "payload"."lessons_blocks_diagram_items" USING btree ("_parent_id");
  CREATE INDEX "lessons_blocks_diagram_items_locale_idx" ON "payload"."lessons_blocks_diagram_items" USING btree ("_locale");
  CREATE INDEX "lessons_blocks_diagram_order_idx" ON "payload"."lessons_blocks_diagram" USING btree ("_order");
  CREATE INDEX "lessons_blocks_diagram_parent_id_idx" ON "payload"."lessons_blocks_diagram" USING btree ("_parent_id");
  CREATE INDEX "lessons_blocks_diagram_path_idx" ON "payload"."lessons_blocks_diagram" USING btree ("_path");
  CREATE INDEX "lessons_blocks_diagram_locale_idx" ON "payload"."lessons_blocks_diagram" USING btree ("_locale");
  CREATE INDEX "_lessons_v_blocks_diagram_items_order_idx" ON "payload"."_lessons_v_blocks_diagram_items" USING btree ("_order");
  CREATE INDEX "_lessons_v_blocks_diagram_items_parent_id_idx" ON "payload"."_lessons_v_blocks_diagram_items" USING btree ("_parent_id");
  CREATE INDEX "_lessons_v_blocks_diagram_items_locale_idx" ON "payload"."_lessons_v_blocks_diagram_items" USING btree ("_locale");
  CREATE INDEX "_lessons_v_blocks_diagram_order_idx" ON "payload"."_lessons_v_blocks_diagram" USING btree ("_order");
  CREATE INDEX "_lessons_v_blocks_diagram_parent_id_idx" ON "payload"."_lessons_v_blocks_diagram" USING btree ("_parent_id");
  CREATE INDEX "_lessons_v_blocks_diagram_path_idx" ON "payload"."_lessons_v_blocks_diagram" USING btree ("_path");
  CREATE INDEX "_lessons_v_blocks_diagram_locale_idx" ON "payload"."_lessons_v_blocks_diagram" USING btree ("_locale");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "payload"."lessons_blocks_diagram_items" CASCADE;
  DROP TABLE "payload"."lessons_blocks_diagram" CASCADE;
  DROP TABLE "payload"."_lessons_v_blocks_diagram_items" CASCADE;
  DROP TABLE "payload"."_lessons_v_blocks_diagram" CASCADE;
  DROP TYPE "payload"."enum_lessons_blocks_diagram_kind";
  DROP TYPE "payload"."enum__lessons_v_blocks_diagram_kind";`)
}
