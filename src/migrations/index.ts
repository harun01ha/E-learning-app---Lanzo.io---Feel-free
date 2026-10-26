import * as migration_20261026_071037_initial from "./20261026_071037_initial";

export const migrations = [
  {
    up: migration_20261026_071037_initial.up,
    down: migration_20261026_071037_initial.down,
    name: "20261026_071037_initial",
  },
];
