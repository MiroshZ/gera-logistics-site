import * as migration_20261028_021123_init_schema from './20261028_021123_init_schema';
import * as migration_20261210_043458_stevedoring_page from './20261210_043458_stevedoring_page';
import * as migration_20261210_070000_compact_stevedoring_hero from './20261210_070000_compact_stevedoring_hero';

export const migrations = [
  {
    up: migration_20261028_021123_init_schema.up,
    down: migration_20261028_021123_init_schema.down,
    name: '20261028_021123_init_schema',
  },
  {
    up: migration_20261210_043458_stevedoring_page.up,
    down: migration_20261210_043458_stevedoring_page.down,
    name: '20261210_043458_stevedoring_page'
  },
  {
    up: migration_20261210_070000_compact_stevedoring_hero.up,
    down: migration_20261210_070000_compact_stevedoring_hero.down,
    name: '20261210_070000_compact_stevedoring_hero'
  },
];
