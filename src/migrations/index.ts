import * as migration_20261026_071037_initial from './20261026_071037_initial';
import * as migration_20261026_072410_content_model from './20261026_072410_content_model';
import * as migration_20261026_080000_media_blob_storage from './20261026_080000_media_blob_storage';
import * as migration_20261026_124232_lesson_order from './20261026_124232_lesson_order';
import * as migration_20261112_065910_knowledge_check from './20261112_065910_knowledge_check';
import * as migration_20261113_042759_packs_and_affiliate_links from './20261113_042759_packs_and_affiliate_links';
import * as migration_20261113_104037_route_intro from './20261113_104037_route_intro';
import * as migration_20261113_153704_testers from './20261113_153704_testers';
import * as migration_20261113_155827_learner_progress from './20261113_155827_learner_progress';
import * as migration_20261116_150657_premium_access from './20261116_150657_premium_access';
import * as migration_20261122_132010_preorders from './20261122_132010_preorders';
import * as migration_20261122_134537_membership_and_signup from './20261122_134537_membership_and_signup';
import * as migration_20261123_173115_sign_in_accounts from './20261123_173115_sign_in_accounts';
import * as migration_20261126_105655_review_board from './20261126_105655_review_board';
import * as migration_20261126_110853_beta_web_signup from './20261126_110853_beta_web_signup';
import * as migration_20261127_175022_web_payments from './20261127_175022_web_payments';
import * as migration_20261129_112054_live_presence from './20261129_112054_live_presence';
import * as migration_20261207_103447_lesson_diagrams from './20261207_103447_lesson_diagrams';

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
    name: '20261112_065910_knowledge_check',
  },
  {
    up: migration_20261113_042759_packs_and_affiliate_links.up,
    down: migration_20261113_042759_packs_and_affiliate_links.down,
    name: '20261113_042759_packs_and_affiliate_links',
  },
  {
    up: migration_20261113_104037_route_intro.up,
    down: migration_20261113_104037_route_intro.down,
    name: '20261113_104037_route_intro',
  },
  {
    up: migration_20261113_153704_testers.up,
    down: migration_20261113_153704_testers.down,
    name: '20261113_153704_testers',
  },
  {
    up: migration_20261113_155827_learner_progress.up,
    down: migration_20261113_155827_learner_progress.down,
    name: '20261113_155827_learner_progress',
  },
  {
    up: migration_20261116_150657_premium_access.up,
    down: migration_20261116_150657_premium_access.down,
    name: '20261116_150657_premium_access',
  },
  {
    up: migration_20261122_132010_preorders.up,
    down: migration_20261122_132010_preorders.down,
    name: '20261122_132010_preorders',
  },
  {
    up: migration_20261122_134537_membership_and_signup.up,
    down: migration_20261122_134537_membership_and_signup.down,
    name: '20261122_134537_membership_and_signup',
  },
  {
    up: migration_20261123_173115_sign_in_accounts.up,
    down: migration_20261123_173115_sign_in_accounts.down,
    name: '20261123_173115_sign_in_accounts',
  },
  {
    up: migration_20261126_105655_review_board.up,
    down: migration_20261126_105655_review_board.down,
    name: '20261126_105655_review_board',
  },
  {
    up: migration_20261126_110853_beta_web_signup.up,
    down: migration_20261126_110853_beta_web_signup.down,
    name: '20261126_110853_beta_web_signup',
  },
  {
    up: migration_20261127_175022_web_payments.up,
    down: migration_20261127_175022_web_payments.down,
    name: '20261127_175022_web_payments',
  },
  {
    up: migration_20261129_112054_live_presence.up,
    down: migration_20261129_112054_live_presence.down,
    name: '20261129_112054_live_presence',
  },
  {
    up: migration_20261207_103447_lesson_diagrams.up,
    down: migration_20261207_103447_lesson_diagrams.down,
    name: '20261207_103447_lesson_diagrams'
  },
];
