import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."testers" ADD COLUMN "paddle_customer_id" varchar;
  ALTER TABLE "payload"."testers" ADD COLUMN "paddle_subscription_id" varchar;
  CREATE INDEX "testers_paddle_subscription_id_idx" ON "payload"."testers" USING btree ("paddle_subscription_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "payload"."testers_paddle_subscription_id_idx";
  ALTER TABLE "payload"."testers" DROP COLUMN "paddle_customer_id";
  ALTER TABLE "payload"."testers" DROP COLUMN "paddle_subscription_id";`)
}
