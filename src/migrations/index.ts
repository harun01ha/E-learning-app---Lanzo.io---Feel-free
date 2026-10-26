import * as migration_20261026_071037_initial from './20261026_071037_initial';
import * as migration_20261026_072410_content_model from './20261026_072410_content_model';

export const migrations = [
  {
    up: migration_20261026_071037_initial.up,
    down: migration_20261026_071037_initial.down,
    name: '20261026_071037_initial',
  },
  {
    up: migration_20261026_072410_content_model.up,
    down: migration_20261026_072410_content_model.down,
    name: '20261026_072410_content_model'
  },
];
