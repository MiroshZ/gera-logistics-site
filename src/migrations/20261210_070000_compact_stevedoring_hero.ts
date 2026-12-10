import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    UPDATE "pages_locales"
    SET "hero_title" = 'Грузовая обработка по России.',
        "intro" = 'Организуем погрузку, выгрузку и перевалку грузов на разных площадках по России. Учитываем груз, место и сроки работ.'
    WHERE "_parent_id" IN (SELECT "id" FROM "pages" WHERE "slug" = 'stevedoring')
      AND "_locale" = 'ru'
      AND "hero_title" = 'Комплексная грузовая обработка в различных регионах России.'
      AND "intro" = 'ООО «Гера» организует погрузку, выгрузку и перевалку грузов на складских и других грузовых площадках. Подбираем оптимальное решение с учетом специфики груза, места и сроков выполнения работ.';

    UPDATE "_pages_v_locales"
    SET "version_hero_title" = 'Грузовая обработка по России.',
        "version_intro" = 'Организуем погрузку, выгрузку и перевалку грузов на разных площадках по России. Учитываем груз, место и сроки работ.'
    WHERE "_parent_id" IN (
      SELECT "id" FROM "_pages_v"
      WHERE "parent_id" IN (SELECT "id" FROM "pages" WHERE "slug" = 'stevedoring')
        AND "latest" = true
    )
      AND "_locale" = 'ru'
      AND "version_hero_title" = 'Комплексная грузовая обработка в различных регионах России.'
      AND "version_intro" = 'ООО «Гера» организует погрузку, выгрузку и перевалку грузов на складских и других грузовых площадках. Подбираем оптимальное решение с учетом специфики груза, места и сроков выполнения работ.';
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    UPDATE "pages_locales"
    SET "hero_title" = 'Комплексная грузовая обработка в различных регионах России.',
        "intro" = 'ООО «Гера» организует погрузку, выгрузку и перевалку грузов на складских и других грузовых площадках. Подбираем оптимальное решение с учетом специфики груза, места и сроков выполнения работ.'
    WHERE "_parent_id" IN (SELECT "id" FROM "pages" WHERE "slug" = 'stevedoring')
      AND "_locale" = 'ru'
      AND "hero_title" = 'Грузовая обработка по России.'
      AND "intro" = 'Организуем погрузку, выгрузку и перевалку грузов на разных площадках по России. Учитываем груз, место и сроки работ.';

    UPDATE "_pages_v_locales"
    SET "version_hero_title" = 'Комплексная грузовая обработка в различных регионах России.',
        "version_intro" = 'ООО «Гера» организует погрузку, выгрузку и перевалку грузов на складских и других грузовых площадках. Подбираем оптимальное решение с учетом специфики груза, места и сроков выполнения работ.'
    WHERE "_parent_id" IN (
      SELECT "id" FROM "_pages_v"
      WHERE "parent_id" IN (SELECT "id" FROM "pages" WHERE "slug" = 'stevedoring')
        AND "latest" = true
    )
      AND "_locale" = 'ru'
      AND "version_hero_title" = 'Грузовая обработка по России.'
      AND "version_intro" = 'Организуем погрузку, выгрузку и перевалку грузов на разных площадках по России. Учитываем груз, место и сроки работ.';
  `)
}
