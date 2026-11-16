import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "payload"."enum_testers_plan" AS ENUM('free', 'premium');
  ALTER TABLE "payload"."testers" ADD COLUMN "plan" "payload"."enum_testers_plan" DEFAULT 'free';
  ALTER TABLE "payload"."testers" ADD COLUMN "trial_started_at" timestamp(3) with time zone;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."testers" DROP COLUMN "plan";
  ALTER TABLE "payload"."testers" DROP COLUMN "trial_started_at";
  DROP TYPE "payload"."enum_testers_plan";`)
}
