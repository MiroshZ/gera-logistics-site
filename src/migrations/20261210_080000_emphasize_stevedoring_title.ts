import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    UPDATE "pages_locales"
    SET "eyebrow" = 'ПОГРУЗОЧНО-РАЗГРУЗОЧНЫЕ РАБОТЫ',
        "hero_title" = 'Стивидорные работы.'
    WHERE "_parent_id" IN (SELECT "id" FROM "pages" WHERE "slug" = 'stevedoring')
      AND "_locale" = 'ru'
      AND "eyebrow" = 'СТИВИДОРНЫЕ И ПОГРУЗОЧНО-РАЗГРУЗОЧНЫЕ РАБОТЫ'
      AND "hero_title" = 'Грузовая обработка по России.';

    UPDATE "_pages_v_locales"
    SET "version_eyebrow" = 'ПОГРУЗОЧНО-РАЗГРУЗОЧНЫЕ РАБОТЫ',
        "version_hero_title" = 'Стивидорные работы.'
    WHERE "_parent_id" IN (
      SELECT "id" FROM "_pages_v"
      WHERE "parent_id" IN (SELECT "id" FROM "pages" WHERE "slug" = 'stevedoring')
        AND "latest" = true
    )
      AND "_locale" = 'ru'
      AND "version_eyebrow" = 'СТИВИДОРНЫЕ И ПОГРУЗОЧНО-РАЗГРУЗОЧНЫЕ РАБОТЫ'
      AND "version_hero_title" = 'Грузовая обработка по России.';
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    UPDATE "pages_locales"
    SET "eyebrow" = 'СТИВИДОРНЫЕ И ПОГРУЗОЧНО-РАЗГРУЗОЧНЫЕ РАБОТЫ',
        "hero_title" = 'Грузовая обработка по России.'
    WHERE "_parent_id" IN (SELECT "id" FROM "pages" WHERE "slug" = 'stevedoring')
      AND "_locale" = 'ru'
      AND "eyebrow" = 'ПОГРУЗОЧНО-РАЗГРУЗОЧНЫЕ РАБОТЫ'
      AND "hero_title" = 'Стивидорные работы.';

    UPDATE "_pages_v_locales"
    SET "version_eyebrow" = 'СТИВИДОРНЫЕ И ПОГРУЗОЧНО-РАЗГРУЗОЧНЫЕ РАБОТЫ',
        "version_hero_title" = 'Грузовая обработка по России.'
    WHERE "_parent_id" IN (
      SELECT "id" FROM "_pages_v"
      WHERE "parent_id" IN (SELECT "id" FROM "pages" WHERE "slug" = 'stevedoring')
        AND "latest" = true
    )
      AND "_locale" = 'ru'
      AND "version_eyebrow" = 'ПОГРУЗОЧНО-РАЗГРУЗОЧНЫЕ РАБОТЫ'
      AND "version_hero_title" = 'Стивидорные работы.';
  `)
}
