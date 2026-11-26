import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "payload"."enum_testers_source" ADD VALUE 'web';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."testers" ALTER COLUMN "source" SET DATA TYPE text;
  ALTER TABLE "payload"."testers" ALTER COLUMN "source" SET DEFAULT 'invite'::text;
  DROP TYPE "payload"."enum_testers_source";
  CREATE TYPE "payload"."enum_testers_source" AS ENUM('invite', 'app');
  ALTER TABLE "payload"."testers" ALTER COLUMN "source" SET DEFAULT 'invite'::"payload"."enum_testers_source";
  ALTER TABLE "payload"."testers" ALTER COLUMN "source" SET DATA TYPE "payload"."enum_testers_source" USING "source"::"payload"."enum_testers_source";`)
}
