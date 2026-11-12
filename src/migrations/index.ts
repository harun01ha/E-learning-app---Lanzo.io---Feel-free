import * as migration_20261026_071037_initial from './20261026_071037_initial';
import * as migration_20261026_072410_content_model from './20261026_072410_content_model';
import * as migration_20261026_080000_media_blob_storage from './20261026_080000_media_blob_storage';
import * as migration_20261026_124232_lesson_order from './20261026_124232_lesson_order';
import * as migration_20261112_065910_knowledge_check from './20261112_065910_knowledge_check';

export const migrations = [
  {
    up: migration_20261026_071037_initial.up,
    down: migration_20261026_071037_initial.down,
    name: '20261026_071037_initial',
  },
  {
    up: migration_20261026_072410_content_model.up,
    down: migration_20261026_072410_content_model.down,
    name: '20261026_072410_content_model',
  },
  {
    up: migration_20261026_080000_media_blob_storage.up,
    down: migration_20261026_080000_media_blob_storage.down,
    name: '20261026_080000_media_blob_storage',
  },
  {
    up: migration_20261026_124232_lesson_order.up,
    down: migration_20261026_124232_lesson_order.down,
    name: '20261026_124232_lesson_order',
  },
  {
    up: migration_20261112_065910_knowledge_check.up,
    down: migration_20261112_065910_knowledge_check.down,
    name: '20261112_065910_knowledge_check'
  },
];
