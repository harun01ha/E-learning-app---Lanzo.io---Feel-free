import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "payload"."enum_testers_source" AS ENUM('invite', 'app');
  CREATE TYPE "payload"."enum_testers_billing_source" AS ENUM('apple', 'web', 'gift');
  CREATE TYPE "payload"."enum_testers_billing_status" AS ENUM('trial', 'active', 'cancelled', 'billing_issue', 'expired');
  ALTER TABLE "payload"."testers" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "payload"."testers" ADD COLUMN "source" "payload"."enum_testers_source" DEFAULT 'invite';
  ALTER TABLE "payload"."testers" ADD COLUMN "billing_source" "payload"."enum_testers_billing_source";
  ALTER TABLE "payload"."testers" ADD COLUMN "billing_status" "payload"."enum_testers_billing_status";
  ALTER TABLE "payload"."testers" ADD COLUMN "billing_product" varchar;
  ALTER TABLE "payload"."testers" ADD COLUMN "premium_until" timestamp(3) with time zone;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."testers" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "payload"."testers" DROP COLUMN "source";
  ALTER TABLE "payload"."testers" DROP COLUMN "billing_source";
  ALTER TABLE "payload"."testers" DROP COLUMN "billing_status";
  ALTER TABLE "payload"."testers" DROP COLUMN "billing_product";
  ALTER TABLE "payload"."testers" DROP COLUMN "premium_until";
  DROP TYPE "payload"."enum_testers_source";
  DROP TYPE "payload"."enum_testers_billing_source";
  DROP TYPE "payload"."enum_testers_billing_status";`)
}
