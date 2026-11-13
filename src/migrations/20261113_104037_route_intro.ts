import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "payload"."business_models_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "payload"."_business_models_v_version_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "payload"."business_models_intro" ADD CONSTRAINT "business_models_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."business_models"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_business_models_v_version_intro" ADD CONSTRAINT "_business_models_v_version_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_business_models_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "business_models_intro_order_idx" ON "payload"."business_models_intro" USING btree ("_order");
  CREATE INDEX "business_models_intro_parent_id_idx" ON "payload"."business_models_intro" USING btree ("_parent_id");
  CREATE INDEX "business_models_intro_locale_idx" ON "payload"."business_models_intro" USING btree ("_locale");
  CREATE INDEX "_business_models_v_version_intro_order_idx" ON "payload"."_business_models_v_version_intro" USING btree ("_order");
  CREATE INDEX "_business_models_v_version_intro_parent_id_idx" ON "payload"."_business_models_v_version_intro" USING btree ("_parent_id");
  CREATE INDEX "_business_models_v_version_intro_locale_idx" ON "payload"."_business_models_v_version_intro" USING btree ("_locale");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "payload"."business_models_intro" CASCADE;
  DROP TABLE "payload"."_business_models_v_version_intro" CASCADE;`)
}
