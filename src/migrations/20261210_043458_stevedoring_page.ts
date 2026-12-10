import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_pages_slug" ADD VALUE 'stevedoring' BEFORE 'fleet';
  ALTER TYPE "public"."enum__pages_v_version_slug" ADD VALUE 'stevedoring' BEFORE 'fleet';
  ALTER TYPE "public"."enum_leads_services" ADD VALUE 'stevedoring';
  ALTER TABLE "leads" ADD COLUMN "port_location" varchar;
  ALTER TABLE "leads" ADD COLUMN "stevedoring_operation" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages" ALTER COLUMN "slug" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_slug";
  CREATE TYPE "public"."enum_pages_slug" AS ENUM('home', 'terminals', 'warehouse', 'container', 'warehouse-services', 'transport', 'fleet', 'about', 'contacts');
  ALTER TABLE "pages" ALTER COLUMN "slug" SET DATA TYPE "public"."enum_pages_slug" USING "slug"::"public"."enum_pages_slug";
  ALTER TABLE "_pages_v" ALTER COLUMN "version_slug" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_version_slug";
  CREATE TYPE "public"."enum__pages_v_version_slug" AS ENUM('home', 'terminals', 'warehouse', 'container', 'warehouse-services', 'transport', 'fleet', 'about', 'contacts');
  ALTER TABLE "_pages_v" ALTER COLUMN "version_slug" SET DATA TYPE "public"."enum__pages_v_version_slug" USING "version_slug"::"public"."enum__pages_v_version_slug";
  ALTER TABLE "leads_services" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_leads_services";
  CREATE TYPE "public"."enum_leads_services" AS ENUM('warehouse', 'container', 'transport');
  ALTER TABLE "leads_services" ALTER COLUMN "value" SET DATA TYPE "public"."enum_leads_services" USING "value"::"public"."enum_leads_services";
  ALTER TABLE "leads" DROP COLUMN "port_location";
  ALTER TABLE "leads" DROP COLUMN "stevedoring_operation";`)
}
