import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "payload"."_locales" AS ENUM('en', 'es', 'zh', 'ru');
  CREATE TYPE "payload"."enum_business_models_tags_kind" AS ENUM('interest', 'skill');
  CREATE TYPE "payload"."enum_business_models_difficulty" AS ENUM('easy', 'medium', 'hard');
  CREATE TYPE "payload"."enum_business_models_risk_level" AS ENUM('low', 'medium', 'high');
  CREATE TYPE "payload"."enum_business_models_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__business_models_v_version_tags_kind" AS ENUM('interest', 'skill');
  CREATE TYPE "payload"."enum__business_models_v_version_difficulty" AS ENUM('easy', 'medium', 'hard');
  CREATE TYPE "payload"."enum__business_models_v_version_risk_level" AS ENUM('low', 'medium', 'high');
  CREATE TYPE "payload"."enum__business_models_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__business_models_v_published_locale" AS ENUM('en', 'es', 'zh', 'ru');
  CREATE TYPE "payload"."enum_roadmaps_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__roadmaps_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__roadmaps_v_published_locale" AS ENUM('en', 'es', 'zh', 'ru');
  CREATE TYPE "payload"."enum_phases_access_tier" AS ENUM('free', 'premium');
  CREATE TYPE "payload"."enum_phases_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__phases_v_version_access_tier" AS ENUM('free', 'premium');
  CREATE TYPE "payload"."enum__phases_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__phases_v_published_locale" AS ENUM('en', 'es', 'zh', 'ru');
  CREATE TYPE "payload"."enum_modules_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__modules_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__modules_v_published_locale" AS ENUM('en', 'es', 'zh', 'ru');
  CREATE TYPE "payload"."enum_lessons_blocks_callout_kind" AS ENUM('tip', 'warning', 'mistake');
  CREATE TYPE "payload"."enum_lessons_blocks_assignment_proof_type" AS ENUM('none', 'note', 'link');
  CREATE TYPE "payload"."enum_lessons_difficulty" AS ENUM('easy', 'medium', 'hard');
  CREATE TYPE "payload"."enum_lessons_access_tier" AS ENUM('free', 'premium');
  CREATE TYPE "payload"."enum_lessons_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__lessons_v_blocks_callout_kind" AS ENUM('tip', 'warning', 'mistake');
  CREATE TYPE "payload"."enum__lessons_v_blocks_assignment_proof_type" AS ENUM('none', 'note', 'link');
  CREATE TYPE "payload"."enum__lessons_v_version_difficulty" AS ENUM('easy', 'medium', 'hard');
  CREATE TYPE "payload"."enum__lessons_v_version_access_tier" AS ENUM('free', 'premium');
  CREATE TYPE "payload"."enum__lessons_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__lessons_v_published_locale" AS ENUM('en', 'es', 'zh', 'ru');
  CREATE TYPE "payload"."enum_resources_kind" AS ENUM('video', 'doc', 'article', 'tool_page');
  CREATE TYPE "payload"."enum_resources_language" AS ENUM('en', 'es', 'zh', 'ru');
  CREATE TYPE "payload"."enum_resources_link_status" AS ENUM('ok', 'broken', 'changed');
  CREATE TYPE "payload"."enum_media_rights" AS ENUM('own_screenshot', 'licensed', 'public_domain');
  CREATE TABLE "payload"."categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar NOT NULL,
  	"position" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."categories_locales" (
  	"name" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."business_models_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "payload"."enum_business_models_tags_kind",
  	"tag" varchar
  );
  
  CREATE TABLE "payload"."business_models" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"category_id" integer,
  	"budget_min_usd" numeric,
  	"budget_max_usd" numeric,
  	"hours_min" numeric,
  	"hours_max" numeric,
  	"difficulty" "payload"."enum_business_models_difficulty",
  	"risk_level" "payload"."enum_business_models_risk_level",
  	"needs_camera" boolean,
  	"needs_inventory" boolean,
  	"client_facing" boolean,
  	"slug" varchar,
  	"position" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_business_models_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."business_models_locales" (
  	"name" varchar,
  	"summary" varchar,
  	"time_to_first_result" varchar,
  	"risks" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_business_models_v_version_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "payload"."enum__business_models_v_version_tags_kind",
  	"tag" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_business_models_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_category_id" integer,
  	"version_budget_min_usd" numeric,
  	"version_budget_max_usd" numeric,
  	"version_hours_min" numeric,
  	"version_hours_max" numeric,
  	"version_difficulty" "payload"."enum__business_models_v_version_difficulty",
  	"version_risk_level" "payload"."enum__business_models_v_version_risk_level",
  	"version_needs_camera" boolean,
  	"version_needs_inventory" boolean,
  	"version_client_facing" boolean,
  	"version_slug" varchar,
  	"version_position" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__business_models_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "payload"."enum__business_models_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "payload"."_business_models_v_locales" (
  	"version_name" varchar,
  	"version_summary" varchar,
  	"version_time_to_first_result" varchar,
  	"version_risks" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."roadmaps" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"business_model_id" integer,
  	"version" numeric DEFAULT 1,
  	"est_total_hours" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_roadmaps_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."roadmaps_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."roadmaps_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"phases_id" integer
  );
  
  CREATE TABLE "payload"."_roadmaps_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_business_model_id" integer,
  	"version_version" numeric DEFAULT 1,
  	"version_est_total_hours" numeric,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__roadmaps_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "payload"."enum__roadmaps_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "payload"."_roadmaps_v_locales" (
  	"version_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_roadmaps_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"phases_id" integer
  );
  
  CREATE TABLE "payload"."phases" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"milestone_badge_icon" varchar,
  	"access_tier" "payload"."enum_phases_access_tier" DEFAULT 'free',
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_phases_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."phases_locales" (
  	"title" varchar,
  	"outcome" varchar,
  	"milestone_title" varchar,
  	"milestone_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."phases_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"modules_id" integer
  );
  
  CREATE TABLE "payload"."_phases_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_milestone_badge_icon" varchar,
  	"version_access_tier" "payload"."enum__phases_v_version_access_tier" DEFAULT 'free',
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__phases_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "payload"."enum__phases_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "payload"."_phases_v_locales" (
  	"version_title" varchar,
  	"version_outcome" varchar,
  	"version_milestone_title" varchar,
  	"version_milestone_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_phases_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"modules_id" integer
  );
  
  CREATE TABLE "payload"."modules" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_modules_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."modules_locales" (
  	"title" varchar,
  	"outcome" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."modules_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"lessons_id" integer
  );
  
  CREATE TABLE "payload"."_modules_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__modules_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "payload"."enum__modules_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "payload"."_modules_v_locales" (
  	"version_title" varchar,
  	"version_outcome" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_modules_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"lessons_id" integer
  );
  
  CREATE TABLE "payload"."lessons_blocks_instruction_step" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"link_label" varchar,
  	"link_url" varchar,
  	"needs_screenshot" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."lessons_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."lessons_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "payload"."enum_lessons_blocks_callout_kind" DEFAULT 'tip',
  	"body" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."lessons_blocks_resource" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"resource_id" integer,
  	"why" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."lessons_blocks_tool" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tool_id" integer,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."lessons_blocks_checklist_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"required" boolean DEFAULT true
  );
  
  CREATE TABLE "payload"."lessons_blocks_checklist" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."lessons_blocks_assignment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"instructions" jsonb,
  	"proof_type" "payload"."enum_lessons_blocks_assignment_proof_type" DEFAULT 'none',
  	"required" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."lessons_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"body" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."lessons_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"note" varchar
  );
  
  CREATE TABLE "payload"."lessons" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"est_minutes" numeric,
  	"difficulty" "payload"."enum_lessons_difficulty",
  	"next_lesson_override_id" integer,
  	"verify_notes" varchar,
  	"last_verified_at" timestamp(3) with time zone,
  	"review_due_at" timestamp(3) with time zone,
  	"access_tier" "payload"."enum_lessons_access_tier" DEFAULT 'free',
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_lessons_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."lessons_locales" (
  	"title" varchar,
  	"summary" varchar,
  	"outcome" varchar,
  	"why_it_matters" jsonb,
  	"est_cost_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_lessons_v_blocks_instruction_step" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"link_label" varchar,
  	"link_url" varchar,
  	"needs_screenshot" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_lessons_v_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_lessons_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "payload"."enum__lessons_v_blocks_callout_kind" DEFAULT 'tip',
  	"body" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_lessons_v_blocks_resource" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"resource_id" integer,
  	"why" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_lessons_v_blocks_tool" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tool_id" integer,
  	"note" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_lessons_v_blocks_checklist_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"required" boolean DEFAULT true,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_lessons_v_blocks_checklist" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_lessons_v_blocks_assignment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"instructions" jsonb,
  	"proof_type" "payload"."enum__lessons_v_blocks_assignment_proof_type" DEFAULT 'none',
  	"required" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_lessons_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"body" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_lessons_v_version_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_lessons_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_est_minutes" numeric,
  	"version_difficulty" "payload"."enum__lessons_v_version_difficulty",
  	"version_next_lesson_override_id" integer,
  	"version_verify_notes" varchar,
  	"version_last_verified_at" timestamp(3) with time zone,
  	"version_review_due_at" timestamp(3) with time zone,
  	"version_access_tier" "payload"."enum__lessons_v_version_access_tier" DEFAULT 'free',
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__lessons_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "payload"."enum__lessons_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "payload"."_lessons_v_locales" (
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_outcome" varchar,
  	"version_why_it_matters" jsonb,
  	"version_est_cost_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."resources" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"kind" "payload"."enum_resources_kind" NOT NULL,
  	"language" "payload"."enum_resources_language" DEFAULT 'en',
  	"publisher" varchar,
  	"author" varchar,
  	"published_at" timestamp(3) with time zone,
  	"last_checked_at" timestamp(3) with time zone,
  	"link_status" "payload"."enum_resources_link_status" DEFAULT 'ok',
  	"license_note" varchar,
  	"embed_allowed" boolean,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."tools" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"free_tier" boolean,
  	"affiliate" boolean,
  	"last_checked_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."tools_locales" (
  	"cost_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"rights" "payload"."enum_media_rights" DEFAULT 'own_screenshot' NOT NULL,
  	"source" varchar,
  	"credit" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_content_url" varchar,
  	"sizes_content_width" numeric,
  	"sizes_content_height" numeric,
  	"sizes_content_mime_type" varchar,
  	"sizes_content_filesize" numeric,
  	"sizes_content_filename" varchar
  );
  
  CREATE TABLE "payload"."media_locales" (
  	"alt" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "categories_id" integer;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "business_models_id" integer;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "roadmaps_id" integer;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "phases_id" integer;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "modules_id" integer;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "lessons_id" integer;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "resources_id" integer;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "tools_id" integer;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "payload"."categories_locales" ADD CONSTRAINT "categories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."business_models_tags" ADD CONSTRAINT "business_models_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."business_models"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."business_models" ADD CONSTRAINT "business_models_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "payload"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."business_models_locales" ADD CONSTRAINT "business_models_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."business_models"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_business_models_v_version_tags" ADD CONSTRAINT "_business_models_v_version_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_business_models_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_business_models_v" ADD CONSTRAINT "_business_models_v_parent_id_business_models_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."business_models"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_business_models_v" ADD CONSTRAINT "_business_models_v_version_category_id_categories_id_fk" FOREIGN KEY ("version_category_id") REFERENCES "payload"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_business_models_v_locales" ADD CONSTRAINT "_business_models_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_business_models_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."roadmaps" ADD CONSTRAINT "roadmaps_business_model_id_business_models_id_fk" FOREIGN KEY ("business_model_id") REFERENCES "payload"."business_models"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."roadmaps_locales" ADD CONSTRAINT "roadmaps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."roadmaps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."roadmaps_rels" ADD CONSTRAINT "roadmaps_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."roadmaps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."roadmaps_rels" ADD CONSTRAINT "roadmaps_rels_phases_fk" FOREIGN KEY ("phases_id") REFERENCES "payload"."phases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_roadmaps_v" ADD CONSTRAINT "_roadmaps_v_parent_id_roadmaps_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."roadmaps"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_roadmaps_v" ADD CONSTRAINT "_roadmaps_v_version_business_model_id_business_models_id_fk" FOREIGN KEY ("version_business_model_id") REFERENCES "payload"."business_models"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_roadmaps_v_locales" ADD CONSTRAINT "_roadmaps_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_roadmaps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_roadmaps_v_rels" ADD CONSTRAINT "_roadmaps_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."_roadmaps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_roadmaps_v_rels" ADD CONSTRAINT "_roadmaps_v_rels_phases_fk" FOREIGN KEY ("phases_id") REFERENCES "payload"."phases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."phases_locales" ADD CONSTRAINT "phases_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."phases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."phases_rels" ADD CONSTRAINT "phases_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."phases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."phases_rels" ADD CONSTRAINT "phases_rels_modules_fk" FOREIGN KEY ("modules_id") REFERENCES "payload"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_phases_v" ADD CONSTRAINT "_phases_v_parent_id_phases_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."phases"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_phases_v_locales" ADD CONSTRAINT "_phases_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_phases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_phases_v_rels" ADD CONSTRAINT "_phases_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."_phases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_phases_v_rels" ADD CONSTRAINT "_phases_v_rels_modules_fk" FOREIGN KEY ("modules_id") REFERENCES "payload"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."modules_locales" ADD CONSTRAINT "modules_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."modules_rels" ADD CONSTRAINT "modules_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."modules_rels" ADD CONSTRAINT "modules_rels_lessons_fk" FOREIGN KEY ("lessons_id") REFERENCES "payload"."lessons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_modules_v" ADD CONSTRAINT "_modules_v_parent_id_modules_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."modules"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_modules_v_locales" ADD CONSTRAINT "_modules_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_modules_v_rels" ADD CONSTRAINT "_modules_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."_modules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_modules_v_rels" ADD CONSTRAINT "_modules_v_rels_lessons_fk" FOREIGN KEY ("lessons_id") REFERENCES "payload"."lessons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."lessons_blocks_instruction_step" ADD CONSTRAINT "lessons_blocks_instruction_step_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."lessons_blocks_instruction_step" ADD CONSTRAINT "lessons_blocks_instruction_step_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."lessons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."lessons_blocks_image" ADD CONSTRAINT "lessons_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."lessons_blocks_image" ADD CONSTRAINT "lessons_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."lessons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."lessons_blocks_callout" ADD CONSTRAINT "lessons_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."lessons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."lessons_blocks_resource" ADD CONSTRAINT "lessons_blocks_resource_resource_id_resources_id_fk" FOREIGN KEY ("resource_id") REFERENCES "payload"."resources"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."lessons_blocks_resource" ADD CONSTRAINT "lessons_blocks_resource_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."lessons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."lessons_blocks_tool" ADD CONSTRAINT "lessons_blocks_tool_tool_id_tools_id_fk" FOREIGN KEY ("tool_id") REFERENCES "payload"."tools"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."lessons_blocks_tool" ADD CONSTRAINT "lessons_blocks_tool_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."lessons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."lessons_blocks_checklist_items" ADD CONSTRAINT "lessons_blocks_checklist_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."lessons_blocks_checklist"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."lessons_blocks_checklist" ADD CONSTRAINT "lessons_blocks_checklist_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."lessons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."lessons_blocks_assignment" ADD CONSTRAINT "lessons_blocks_assignment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."lessons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."lessons_blocks_rich_text" ADD CONSTRAINT "lessons_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."lessons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."lessons_sources" ADD CONSTRAINT "lessons_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."lessons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."lessons" ADD CONSTRAINT "lessons_next_lesson_override_id_lessons_id_fk" FOREIGN KEY ("next_lesson_override_id") REFERENCES "payload"."lessons"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."lessons_locales" ADD CONSTRAINT "lessons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."lessons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_blocks_instruction_step" ADD CONSTRAINT "_lessons_v_blocks_instruction_step_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_blocks_instruction_step" ADD CONSTRAINT "_lessons_v_blocks_instruction_step_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_lessons_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_blocks_image" ADD CONSTRAINT "_lessons_v_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_blocks_image" ADD CONSTRAINT "_lessons_v_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_lessons_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_blocks_callout" ADD CONSTRAINT "_lessons_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_lessons_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_blocks_resource" ADD CONSTRAINT "_lessons_v_blocks_resource_resource_id_resources_id_fk" FOREIGN KEY ("resource_id") REFERENCES "payload"."resources"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_blocks_resource" ADD CONSTRAINT "_lessons_v_blocks_resource_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_lessons_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_blocks_tool" ADD CONSTRAINT "_lessons_v_blocks_tool_tool_id_tools_id_fk" FOREIGN KEY ("tool_id") REFERENCES "payload"."tools"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_blocks_tool" ADD CONSTRAINT "_lessons_v_blocks_tool_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_lessons_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_blocks_checklist_items" ADD CONSTRAINT "_lessons_v_blocks_checklist_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_lessons_v_blocks_checklist"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_blocks_checklist" ADD CONSTRAINT "_lessons_v_blocks_checklist_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_lessons_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_blocks_assignment" ADD CONSTRAINT "_lessons_v_blocks_assignment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_lessons_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_blocks_rich_text" ADD CONSTRAINT "_lessons_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_lessons_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_version_sources" ADD CONSTRAINT "_lessons_v_version_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_lessons_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v" ADD CONSTRAINT "_lessons_v_parent_id_lessons_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."lessons"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v" ADD CONSTRAINT "_lessons_v_version_next_lesson_override_id_lessons_id_fk" FOREIGN KEY ("version_next_lesson_override_id") REFERENCES "payload"."lessons"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_lessons_v_locales" ADD CONSTRAINT "_lessons_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_lessons_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."tools_locales" ADD CONSTRAINT "tools_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "categories_slug_idx" ON "payload"."categories" USING btree ("slug");
  CREATE INDEX "categories_updated_at_idx" ON "payload"."categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "payload"."categories" USING btree ("created_at");
  CREATE UNIQUE INDEX "categories_locales_locale_parent_id_unique" ON "payload"."categories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "categories_locales_parent_id_idx" ON "payload"."categories_locales" USING btree ("_parent_id");
  CREATE INDEX "business_models_tags_order_idx" ON "payload"."business_models_tags" USING btree ("_order");
  CREATE INDEX "business_models_tags_parent_id_idx" ON "payload"."business_models_tags" USING btree ("_parent_id");
  CREATE INDEX "business_models_category_idx" ON "payload"."business_models" USING btree ("category_id");
  CREATE UNIQUE INDEX "business_models_slug_idx" ON "payload"."business_models" USING btree ("slug");
  CREATE INDEX "business_models_updated_at_idx" ON "payload"."business_models" USING btree ("updated_at");
  CREATE INDEX "business_models_created_at_idx" ON "payload"."business_models" USING btree ("created_at");
  CREATE INDEX "business_models__status_idx" ON "payload"."business_models" USING btree ("_status");
  CREATE UNIQUE INDEX "business_models_locales_locale_parent_id_unique" ON "payload"."business_models_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "business_models_locales_parent_id_idx" ON "payload"."business_models_locales" USING btree ("_parent_id");
  CREATE INDEX "_business_models_v_version_tags_order_idx" ON "payload"."_business_models_v_version_tags" USING btree ("_order");
  CREATE INDEX "_business_models_v_version_tags_parent_id_idx" ON "payload"."_business_models_v_version_tags" USING btree ("_parent_id");
  CREATE INDEX "_business_models_v_parent_idx" ON "payload"."_business_models_v" USING btree ("parent_id");
  CREATE INDEX "_business_models_v_version_version_category_idx" ON "payload"."_business_models_v" USING btree ("version_category_id");
  CREATE INDEX "_business_models_v_version_version_slug_idx" ON "payload"."_business_models_v" USING btree ("version_slug");
  CREATE INDEX "_business_models_v_version_version_updated_at_idx" ON "payload"."_business_models_v" USING btree ("version_updated_at");
  CREATE INDEX "_business_models_v_version_version_created_at_idx" ON "payload"."_business_models_v" USING btree ("version_created_at");
  CREATE INDEX "_business_models_v_version_version__status_idx" ON "payload"."_business_models_v" USING btree ("version__status");
  CREATE INDEX "_business_models_v_created_at_idx" ON "payload"."_business_models_v" USING btree ("created_at");
  CREATE INDEX "_business_models_v_updated_at_idx" ON "payload"."_business_models_v" USING btree ("updated_at");
  CREATE INDEX "_business_models_v_snapshot_idx" ON "payload"."_business_models_v" USING btree ("snapshot");
  CREATE INDEX "_business_models_v_published_locale_idx" ON "payload"."_business_models_v" USING btree ("published_locale");
  CREATE INDEX "_business_models_v_latest_idx" ON "payload"."_business_models_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_business_models_v_locales_locale_parent_id_unique" ON "payload"."_business_models_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_business_models_v_locales_parent_id_idx" ON "payload"."_business_models_v_locales" USING btree ("_parent_id");
  CREATE INDEX "roadmaps_business_model_idx" ON "payload"."roadmaps" USING btree ("business_model_id");
  CREATE INDEX "roadmaps_updated_at_idx" ON "payload"."roadmaps" USING btree ("updated_at");
  CREATE INDEX "roadmaps_created_at_idx" ON "payload"."roadmaps" USING btree ("created_at");
  CREATE INDEX "roadmaps__status_idx" ON "payload"."roadmaps" USING btree ("_status");
  CREATE UNIQUE INDEX "roadmaps_locales_locale_parent_id_unique" ON "payload"."roadmaps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "roadmaps_locales_parent_id_idx" ON "payload"."roadmaps_locales" USING btree ("_parent_id");
  CREATE INDEX "roadmaps_rels_order_idx" ON "payload"."roadmaps_rels" USING btree ("order");
  CREATE INDEX "roadmaps_rels_parent_idx" ON "payload"."roadmaps_rels" USING btree ("parent_id");
  CREATE INDEX "roadmaps_rels_path_idx" ON "payload"."roadmaps_rels" USING btree ("path");
  CREATE INDEX "roadmaps_rels_phases_id_idx" ON "payload"."roadmaps_rels" USING btree ("phases_id");
  CREATE INDEX "_roadmaps_v_parent_idx" ON "payload"."_roadmaps_v" USING btree ("parent_id");
  CREATE INDEX "_roadmaps_v_version_version_business_model_idx" ON "payload"."_roadmaps_v" USING btree ("version_business_model_id");
  CREATE INDEX "_roadmaps_v_version_version_updated_at_idx" ON "payload"."_roadmaps_v" USING btree ("version_updated_at");
  CREATE INDEX "_roadmaps_v_version_version_created_at_idx" ON "payload"."_roadmaps_v" USING btree ("version_created_at");
  CREATE INDEX "_roadmaps_v_version_version__status_idx" ON "payload"."_roadmaps_v" USING btree ("version__status");
  CREATE INDEX "_roadmaps_v_created_at_idx" ON "payload"."_roadmaps_v" USING btree ("created_at");
  CREATE INDEX "_roadmaps_v_updated_at_idx" ON "payload"."_roadmaps_v" USING btree ("updated_at");
  CREATE INDEX "_roadmaps_v_snapshot_idx" ON "payload"."_roadmaps_v" USING btree ("snapshot");
  CREATE INDEX "_roadmaps_v_published_locale_idx" ON "payload"."_roadmaps_v" USING btree ("published_locale");
  CREATE INDEX "_roadmaps_v_latest_idx" ON "payload"."_roadmaps_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_roadmaps_v_locales_locale_parent_id_unique" ON "payload"."_roadmaps_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_roadmaps_v_locales_parent_id_idx" ON "payload"."_roadmaps_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_roadmaps_v_rels_order_idx" ON "payload"."_roadmaps_v_rels" USING btree ("order");
  CREATE INDEX "_roadmaps_v_rels_parent_idx" ON "payload"."_roadmaps_v_rels" USING btree ("parent_id");
  CREATE INDEX "_roadmaps_v_rels_path_idx" ON "payload"."_roadmaps_v_rels" USING btree ("path");
  CREATE INDEX "_roadmaps_v_rels_phases_id_idx" ON "payload"."_roadmaps_v_rels" USING btree ("phases_id");
  CREATE UNIQUE INDEX "phases_slug_idx" ON "payload"."phases" USING btree ("slug");
  CREATE INDEX "phases_updated_at_idx" ON "payload"."phases" USING btree ("updated_at");
  CREATE INDEX "phases_created_at_idx" ON "payload"."phases" USING btree ("created_at");
  CREATE INDEX "phases__status_idx" ON "payload"."phases" USING btree ("_status");
  CREATE UNIQUE INDEX "phases_locales_locale_parent_id_unique" ON "payload"."phases_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "phases_locales_parent_id_idx" ON "payload"."phases_locales" USING btree ("_parent_id");
  CREATE INDEX "phases_rels_order_idx" ON "payload"."phases_rels" USING btree ("order");
  CREATE INDEX "phases_rels_parent_idx" ON "payload"."phases_rels" USING btree ("parent_id");
  CREATE INDEX "phases_rels_path_idx" ON "payload"."phases_rels" USING btree ("path");
  CREATE INDEX "phases_rels_modules_id_idx" ON "payload"."phases_rels" USING btree ("modules_id");
  CREATE INDEX "_phases_v_parent_idx" ON "payload"."_phases_v" USING btree ("parent_id");
  CREATE INDEX "_phases_v_version_version_slug_idx" ON "payload"."_phases_v" USING btree ("version_slug");
  CREATE INDEX "_phases_v_version_version_updated_at_idx" ON "payload"."_phases_v" USING btree ("version_updated_at");
  CREATE INDEX "_phases_v_version_version_created_at_idx" ON "payload"."_phases_v" USING btree ("version_created_at");
  CREATE INDEX "_phases_v_version_version__status_idx" ON "payload"."_phases_v" USING btree ("version__status");
  CREATE INDEX "_phases_v_created_at_idx" ON "payload"."_phases_v" USING btree ("created_at");
  CREATE INDEX "_phases_v_updated_at_idx" ON "payload"."_phases_v" USING btree ("updated_at");
  CREATE INDEX "_phases_v_snapshot_idx" ON "payload"."_phases_v" USING btree ("snapshot");
  CREATE INDEX "_phases_v_published_locale_idx" ON "payload"."_phases_v" USING btree ("published_locale");
  CREATE INDEX "_phases_v_latest_idx" ON "payload"."_phases_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_phases_v_locales_locale_parent_id_unique" ON "payload"."_phases_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_phases_v_locales_parent_id_idx" ON "payload"."_phases_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_phases_v_rels_order_idx" ON "payload"."_phases_v_rels" USING btree ("order");
  CREATE INDEX "_phases_v_rels_parent_idx" ON "payload"."_phases_v_rels" USING btree ("parent_id");
  CREATE INDEX "_phases_v_rels_path_idx" ON "payload"."_phases_v_rels" USING btree ("path");
  CREATE INDEX "_phases_v_rels_modules_id_idx" ON "payload"."_phases_v_rels" USING btree ("modules_id");
  CREATE UNIQUE INDEX "modules_slug_idx" ON "payload"."modules" USING btree ("slug");
  CREATE INDEX "modules_updated_at_idx" ON "payload"."modules" USING btree ("updated_at");
  CREATE INDEX "modules_created_at_idx" ON "payload"."modules" USING btree ("created_at");
  CREATE INDEX "modules__status_idx" ON "payload"."modules" USING btree ("_status");
  CREATE UNIQUE INDEX "modules_locales_locale_parent_id_unique" ON "payload"."modules_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "modules_locales_parent_id_idx" ON "payload"."modules_locales" USING btree ("_parent_id");
  CREATE INDEX "modules_rels_order_idx" ON "payload"."modules_rels" USING btree ("order");
  CREATE INDEX "modules_rels_parent_idx" ON "payload"."modules_rels" USING btree ("parent_id");
  CREATE INDEX "modules_rels_path_idx" ON "payload"."modules_rels" USING btree ("path");
  CREATE INDEX "modules_rels_lessons_id_idx" ON "payload"."modules_rels" USING btree ("lessons_id");
  CREATE INDEX "_modules_v_parent_idx" ON "payload"."_modules_v" USING btree ("parent_id");
  CREATE INDEX "_modules_v_version_version_slug_idx" ON "payload"."_modules_v" USING btree ("version_slug");
  CREATE INDEX "_modules_v_version_version_updated_at_idx" ON "payload"."_modules_v" USING btree ("version_updated_at");
  CREATE INDEX "_modules_v_version_version_created_at_idx" ON "payload"."_modules_v" USING btree ("version_created_at");
  CREATE INDEX "_modules_v_version_version__status_idx" ON "payload"."_modules_v" USING btree ("version__status");
  CREATE INDEX "_modules_v_created_at_idx" ON "payload"."_modules_v" USING btree ("created_at");
  CREATE INDEX "_modules_v_updated_at_idx" ON "payload"."_modules_v" USING btree ("updated_at");
  CREATE INDEX "_modules_v_snapshot_idx" ON "payload"."_modules_v" USING btree ("snapshot");
  CREATE INDEX "_modules_v_published_locale_idx" ON "payload"."_modules_v" USING btree ("published_locale");
  CREATE INDEX "_modules_v_latest_idx" ON "payload"."_modules_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_modules_v_locales_locale_parent_id_unique" ON "payload"."_modules_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_modules_v_locales_parent_id_idx" ON "payload"."_modules_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_modules_v_rels_order_idx" ON "payload"."_modules_v_rels" USING btree ("order");
  CREATE INDEX "_modules_v_rels_parent_idx" ON "payload"."_modules_v_rels" USING btree ("parent_id");
  CREATE INDEX "_modules_v_rels_path_idx" ON "payload"."_modules_v_rels" USING btree ("path");
  CREATE INDEX "_modules_v_rels_lessons_id_idx" ON "payload"."_modules_v_rels" USING btree ("lessons_id");
  CREATE INDEX "lessons_blocks_instruction_step_order_idx" ON "payload"."lessons_blocks_instruction_step" USING btree ("_order");
  CREATE INDEX "lessons_blocks_instruction_step_parent_id_idx" ON "payload"."lessons_blocks_instruction_step" USING btree ("_parent_id");
  CREATE INDEX "lessons_blocks_instruction_step_path_idx" ON "payload"."lessons_blocks_instruction_step" USING btree ("_path");
  CREATE INDEX "lessons_blocks_instruction_step_locale_idx" ON "payload"."lessons_blocks_instruction_step" USING btree ("_locale");
  CREATE INDEX "lessons_blocks_instruction_step_image_idx" ON "payload"."lessons_blocks_instruction_step" USING btree ("image_id");
  CREATE INDEX "lessons_blocks_image_order_idx" ON "payload"."lessons_blocks_image" USING btree ("_order");
  CREATE INDEX "lessons_blocks_image_parent_id_idx" ON "payload"."lessons_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "lessons_blocks_image_path_idx" ON "payload"."lessons_blocks_image" USING btree ("_path");
  CREATE INDEX "lessons_blocks_image_locale_idx" ON "payload"."lessons_blocks_image" USING btree ("_locale");
  CREATE INDEX "lessons_blocks_image_image_idx" ON "payload"."lessons_blocks_image" USING btree ("image_id");
  CREATE INDEX "lessons_blocks_callout_order_idx" ON "payload"."lessons_blocks_callout" USING btree ("_order");
  CREATE INDEX "lessons_blocks_callout_parent_id_idx" ON "payload"."lessons_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "lessons_blocks_callout_path_idx" ON "payload"."lessons_blocks_callout" USING btree ("_path");
  CREATE INDEX "lessons_blocks_callout_locale_idx" ON "payload"."lessons_blocks_callout" USING btree ("_locale");
  CREATE INDEX "lessons_blocks_resource_order_idx" ON "payload"."lessons_blocks_resource" USING btree ("_order");
  CREATE INDEX "lessons_blocks_resource_parent_id_idx" ON "payload"."lessons_blocks_resource" USING btree ("_parent_id");
  CREATE INDEX "lessons_blocks_resource_path_idx" ON "payload"."lessons_blocks_resource" USING btree ("_path");
  CREATE INDEX "lessons_blocks_resource_locale_idx" ON "payload"."lessons_blocks_resource" USING btree ("_locale");
  CREATE INDEX "lessons_blocks_resource_resource_idx" ON "payload"."lessons_blocks_resource" USING btree ("resource_id");
  CREATE INDEX "lessons_blocks_tool_order_idx" ON "payload"."lessons_blocks_tool" USING btree ("_order");
  CREATE INDEX "lessons_blocks_tool_parent_id_idx" ON "payload"."lessons_blocks_tool" USING btree ("_parent_id");
  CREATE INDEX "lessons_blocks_tool_path_idx" ON "payload"."lessons_blocks_tool" USING btree ("_path");
  CREATE INDEX "lessons_blocks_tool_locale_idx" ON "payload"."lessons_blocks_tool" USING btree ("_locale");
  CREATE INDEX "lessons_blocks_tool_tool_idx" ON "payload"."lessons_blocks_tool" USING btree ("tool_id");
  CREATE INDEX "lessons_blocks_checklist_items_order_idx" ON "payload"."lessons_blocks_checklist_items" USING btree ("_order");
  CREATE INDEX "lessons_blocks_checklist_items_parent_id_idx" ON "payload"."lessons_blocks_checklist_items" USING btree ("_parent_id");
  CREATE INDEX "lessons_blocks_checklist_items_locale_idx" ON "payload"."lessons_blocks_checklist_items" USING btree ("_locale");
  CREATE INDEX "lessons_blocks_checklist_order_idx" ON "payload"."lessons_blocks_checklist" USING btree ("_order");
  CREATE INDEX "lessons_blocks_checklist_parent_id_idx" ON "payload"."lessons_blocks_checklist" USING btree ("_parent_id");
  CREATE INDEX "lessons_blocks_checklist_path_idx" ON "payload"."lessons_blocks_checklist" USING btree ("_path");
  CREATE INDEX "lessons_blocks_checklist_locale_idx" ON "payload"."lessons_blocks_checklist" USING btree ("_locale");
  CREATE INDEX "lessons_blocks_assignment_order_idx" ON "payload"."lessons_blocks_assignment" USING btree ("_order");
  CREATE INDEX "lessons_blocks_assignment_parent_id_idx" ON "payload"."lessons_blocks_assignment" USING btree ("_parent_id");
  CREATE INDEX "lessons_blocks_assignment_path_idx" ON "payload"."lessons_blocks_assignment" USING btree ("_path");
  CREATE INDEX "lessons_blocks_assignment_locale_idx" ON "payload"."lessons_blocks_assignment" USING btree ("_locale");
  CREATE INDEX "lessons_blocks_rich_text_order_idx" ON "payload"."lessons_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "lessons_blocks_rich_text_parent_id_idx" ON "payload"."lessons_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "lessons_blocks_rich_text_path_idx" ON "payload"."lessons_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "lessons_blocks_rich_text_locale_idx" ON "payload"."lessons_blocks_rich_text" USING btree ("_locale");
  CREATE INDEX "lessons_sources_order_idx" ON "payload"."lessons_sources" USING btree ("_order");
  CREATE INDEX "lessons_sources_parent_id_idx" ON "payload"."lessons_sources" USING btree ("_parent_id");
  CREATE INDEX "lessons_next_lesson_override_idx" ON "payload"."lessons" USING btree ("next_lesson_override_id");
  CREATE UNIQUE INDEX "lessons_slug_idx" ON "payload"."lessons" USING btree ("slug");
  CREATE INDEX "lessons_updated_at_idx" ON "payload"."lessons" USING btree ("updated_at");
  CREATE INDEX "lessons_created_at_idx" ON "payload"."lessons" USING btree ("created_at");
  CREATE INDEX "lessons__status_idx" ON "payload"."lessons" USING btree ("_status");
  CREATE UNIQUE INDEX "lessons_locales_locale_parent_id_unique" ON "payload"."lessons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "lessons_locales_parent_id_idx" ON "payload"."lessons_locales" USING btree ("_parent_id");
  CREATE INDEX "_lessons_v_blocks_instruction_step_order_idx" ON "payload"."_lessons_v_blocks_instruction_step" USING btree ("_order");
  CREATE INDEX "_lessons_v_blocks_instruction_step_parent_id_idx" ON "payload"."_lessons_v_blocks_instruction_step" USING btree ("_parent_id");
  CREATE INDEX "_lessons_v_blocks_instruction_step_path_idx" ON "payload"."_lessons_v_blocks_instruction_step" USING btree ("_path");
  CREATE INDEX "_lessons_v_blocks_instruction_step_locale_idx" ON "payload"."_lessons_v_blocks_instruction_step" USING btree ("_locale");
  CREATE INDEX "_lessons_v_blocks_instruction_step_image_idx" ON "payload"."_lessons_v_blocks_instruction_step" USING btree ("image_id");
  CREATE INDEX "_lessons_v_blocks_image_order_idx" ON "payload"."_lessons_v_blocks_image" USING btree ("_order");
  CREATE INDEX "_lessons_v_blocks_image_parent_id_idx" ON "payload"."_lessons_v_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "_lessons_v_blocks_image_path_idx" ON "payload"."_lessons_v_blocks_image" USING btree ("_path");
  CREATE INDEX "_lessons_v_blocks_image_locale_idx" ON "payload"."_lessons_v_blocks_image" USING btree ("_locale");
  CREATE INDEX "_lessons_v_blocks_image_image_idx" ON "payload"."_lessons_v_blocks_image" USING btree ("image_id");
  CREATE INDEX "_lessons_v_blocks_callout_order_idx" ON "payload"."_lessons_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_lessons_v_blocks_callout_parent_id_idx" ON "payload"."_lessons_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_lessons_v_blocks_callout_path_idx" ON "payload"."_lessons_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_lessons_v_blocks_callout_locale_idx" ON "payload"."_lessons_v_blocks_callout" USING btree ("_locale");
  CREATE INDEX "_lessons_v_blocks_resource_order_idx" ON "payload"."_lessons_v_blocks_resource" USING btree ("_order");
  CREATE INDEX "_lessons_v_blocks_resource_parent_id_idx" ON "payload"."_lessons_v_blocks_resource" USING btree ("_parent_id");
  CREATE INDEX "_lessons_v_blocks_resource_path_idx" ON "payload"."_lessons_v_blocks_resource" USING btree ("_path");
  CREATE INDEX "_lessons_v_blocks_resource_locale_idx" ON "payload"."_lessons_v_blocks_resource" USING btree ("_locale");
  CREATE INDEX "_lessons_v_blocks_resource_resource_idx" ON "payload"."_lessons_v_blocks_resource" USING btree ("resource_id");
  CREATE INDEX "_lessons_v_blocks_tool_order_idx" ON "payload"."_lessons_v_blocks_tool" USING btree ("_order");
  CREATE INDEX "_lessons_v_blocks_tool_parent_id_idx" ON "payload"."_lessons_v_blocks_tool" USING btree ("_parent_id");
  CREATE INDEX "_lessons_v_blocks_tool_path_idx" ON "payload"."_lessons_v_blocks_tool" USING btree ("_path");
  CREATE INDEX "_lessons_v_blocks_tool_locale_idx" ON "payload"."_lessons_v_blocks_tool" USING btree ("_locale");
  CREATE INDEX "_lessons_v_blocks_tool_tool_idx" ON "payload"."_lessons_v_blocks_tool" USING btree ("tool_id");
  CREATE INDEX "_lessons_v_blocks_checklist_items_order_idx" ON "payload"."_lessons_v_blocks_checklist_items" USING btree ("_order");
  CREATE INDEX "_lessons_v_blocks_checklist_items_parent_id_idx" ON "payload"."_lessons_v_blocks_checklist_items" USING btree ("_parent_id");
  CREATE INDEX "_lessons_v_blocks_checklist_items_locale_idx" ON "payload"."_lessons_v_blocks_checklist_items" USING btree ("_locale");
  CREATE INDEX "_lessons_v_blocks_checklist_order_idx" ON "payload"."_lessons_v_blocks_checklist" USING btree ("_order");
  CREATE INDEX "_lessons_v_blocks_checklist_parent_id_idx" ON "payload"."_lessons_v_blocks_checklist" USING btree ("_parent_id");
  CREATE INDEX "_lessons_v_blocks_checklist_path_idx" ON "payload"."_lessons_v_blocks_checklist" USING btree ("_path");
  CREATE INDEX "_lessons_v_blocks_checklist_locale_idx" ON "payload"."_lessons_v_blocks_checklist" USING btree ("_locale");
  CREATE INDEX "_lessons_v_blocks_assignment_order_idx" ON "payload"."_lessons_v_blocks_assignment" USING btree ("_order");
  CREATE INDEX "_lessons_v_blocks_assignment_parent_id_idx" ON "payload"."_lessons_v_blocks_assignment" USING btree ("_parent_id");
  CREATE INDEX "_lessons_v_blocks_assignment_path_idx" ON "payload"."_lessons_v_blocks_assignment" USING btree ("_path");
  CREATE INDEX "_lessons_v_blocks_assignment_locale_idx" ON "payload"."_lessons_v_blocks_assignment" USING btree ("_locale");
  CREATE INDEX "_lessons_v_blocks_rich_text_order_idx" ON "payload"."_lessons_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_lessons_v_blocks_rich_text_parent_id_idx" ON "payload"."_lessons_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_lessons_v_blocks_rich_text_path_idx" ON "payload"."_lessons_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_lessons_v_blocks_rich_text_locale_idx" ON "payload"."_lessons_v_blocks_rich_text" USING btree ("_locale");
  CREATE INDEX "_lessons_v_version_sources_order_idx" ON "payload"."_lessons_v_version_sources" USING btree ("_order");
  CREATE INDEX "_lessons_v_version_sources_parent_id_idx" ON "payload"."_lessons_v_version_sources" USING btree ("_parent_id");
  CREATE INDEX "_lessons_v_parent_idx" ON "payload"."_lessons_v" USING btree ("parent_id");
  CREATE INDEX "_lessons_v_version_version_next_lesson_override_idx" ON "payload"."_lessons_v" USING btree ("version_next_lesson_override_id");
  CREATE INDEX "_lessons_v_version_version_slug_idx" ON "payload"."_lessons_v" USING btree ("version_slug");
  CREATE INDEX "_lessons_v_version_version_updated_at_idx" ON "payload"."_lessons_v" USING btree ("version_updated_at");
  CREATE INDEX "_lessons_v_version_version_created_at_idx" ON "payload"."_lessons_v" USING btree ("version_created_at");
  CREATE INDEX "_lessons_v_version_version__status_idx" ON "payload"."_lessons_v" USING btree ("version__status");
  CREATE INDEX "_lessons_v_created_at_idx" ON "payload"."_lessons_v" USING btree ("created_at");
  CREATE INDEX "_lessons_v_updated_at_idx" ON "payload"."_lessons_v" USING btree ("updated_at");
  CREATE INDEX "_lessons_v_snapshot_idx" ON "payload"."_lessons_v" USING btree ("snapshot");
  CREATE INDEX "_lessons_v_published_locale_idx" ON "payload"."_lessons_v" USING btree ("published_locale");
  CREATE INDEX "_lessons_v_latest_idx" ON "payload"."_lessons_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_lessons_v_locales_locale_parent_id_unique" ON "payload"."_lessons_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_lessons_v_locales_parent_id_idx" ON "payload"."_lessons_v_locales" USING btree ("_parent_id");
  CREATE INDEX "resources_updated_at_idx" ON "payload"."resources" USING btree ("updated_at");
  CREATE INDEX "resources_created_at_idx" ON "payload"."resources" USING btree ("created_at");
  CREATE INDEX "tools_updated_at_idx" ON "payload"."tools" USING btree ("updated_at");
  CREATE INDEX "tools_created_at_idx" ON "payload"."tools" USING btree ("created_at");
  CREATE UNIQUE INDEX "tools_locales_locale_parent_id_unique" ON "payload"."tools_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "tools_locales_parent_id_idx" ON "payload"."tools_locales" USING btree ("_parent_id");
  CREATE INDEX "media_updated_at_idx" ON "payload"."media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "payload"."media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "payload"."media" USING btree ("filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "payload"."media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_content_sizes_content_filename_idx" ON "payload"."media" USING btree ("sizes_content_filename");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "payload"."media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "media_locales_parent_id_idx" ON "payload"."media_locales" USING btree ("_parent_id");
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "payload"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_business_models_fk" FOREIGN KEY ("business_models_id") REFERENCES "payload"."business_models"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_roadmaps_fk" FOREIGN KEY ("roadmaps_id") REFERENCES "payload"."roadmaps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_phases_fk" FOREIGN KEY ("phases_id") REFERENCES "payload"."phases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_modules_fk" FOREIGN KEY ("modules_id") REFERENCES "payload"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_lessons_fk" FOREIGN KEY ("lessons_id") REFERENCES "payload"."lessons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_resources_fk" FOREIGN KEY ("resources_id") REFERENCES "payload"."resources"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tools_fk" FOREIGN KEY ("tools_id") REFERENCES "payload"."tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "payload"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_business_models_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("business_models_id");
  CREATE INDEX "payload_locked_documents_rels_roadmaps_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("roadmaps_id");
  CREATE INDEX "payload_locked_documents_rels_phases_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("phases_id");
  CREATE INDEX "payload_locked_documents_rels_modules_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("modules_id");
  CREATE INDEX "payload_locked_documents_rels_lessons_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("lessons_id");
  CREATE INDEX "payload_locked_documents_rels_resources_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("resources_id");
  CREATE INDEX "payload_locked_documents_rels_tools_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("tools_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("media_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."categories_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."business_models_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."business_models" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."business_models_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_business_models_v_version_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_business_models_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_business_models_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."roadmaps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."roadmaps_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."roadmaps_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_roadmaps_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_roadmaps_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_roadmaps_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."phases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."phases_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."phases_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_phases_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_phases_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_phases_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."modules" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."modules_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."modules_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_modules_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_modules_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_modules_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."lessons_blocks_instruction_step" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."lessons_blocks_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."lessons_blocks_callout" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."lessons_blocks_resource" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."lessons_blocks_tool" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."lessons_blocks_checklist_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."lessons_blocks_checklist" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."lessons_blocks_assignment" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."lessons_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."lessons_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."lessons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."lessons_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_lessons_v_blocks_instruction_step" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_lessons_v_blocks_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_lessons_v_blocks_callout" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_lessons_v_blocks_resource" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_lessons_v_blocks_tool" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_lessons_v_blocks_checklist_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_lessons_v_blocks_checklist" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_lessons_v_blocks_assignment" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_lessons_v_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_lessons_v_version_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_lessons_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_lessons_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."resources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."tools" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."tools_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."media_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "payload"."categories" CASCADE;
  DROP TABLE "payload"."categories_locales" CASCADE;
  DROP TABLE "payload"."business_models_tags" CASCADE;
  DROP TABLE "payload"."business_models" CASCADE;
  DROP TABLE "payload"."business_models_locales" CASCADE;
  DROP TABLE "payload"."_business_models_v_version_tags" CASCADE;
  DROP TABLE "payload"."_business_models_v" CASCADE;
  DROP TABLE "payload"."_business_models_v_locales" CASCADE;
  DROP TABLE "payload"."roadmaps" CASCADE;
  DROP TABLE "payload"."roadmaps_locales" CASCADE;
  DROP TABLE "payload"."roadmaps_rels" CASCADE;
  DROP TABLE "payload"."_roadmaps_v" CASCADE;
  DROP TABLE "payload"."_roadmaps_v_locales" CASCADE;
  DROP TABLE "payload"."_roadmaps_v_rels" CASCADE;
  DROP TABLE "payload"."phases" CASCADE;
  DROP TABLE "payload"."phases_locales" CASCADE;
  DROP TABLE "payload"."phases_rels" CASCADE;
  DROP TABLE "payload"."_phases_v" CASCADE;
  DROP TABLE "payload"."_phases_v_locales" CASCADE;
  DROP TABLE "payload"."_phases_v_rels" CASCADE;
  DROP TABLE "payload"."modules" CASCADE;
  DROP TABLE "payload"."modules_locales" CASCADE;
  DROP TABLE "payload"."modules_rels" CASCADE;
  DROP TABLE "payload"."_modules_v" CASCADE;
  DROP TABLE "payload"."_modules_v_locales" CASCADE;
  DROP TABLE "payload"."_modules_v_rels" CASCADE;
  DROP TABLE "payload"."lessons_blocks_instruction_step" CASCADE;
  DROP TABLE "payload"."lessons_blocks_image" CASCADE;
  DROP TABLE "payload"."lessons_blocks_callout" CASCADE;
  DROP TABLE "payload"."lessons_blocks_resource" CASCADE;
  DROP TABLE "payload"."lessons_blocks_tool" CASCADE;
  DROP TABLE "payload"."lessons_blocks_checklist_items" CASCADE;
  DROP TABLE "payload"."lessons_blocks_checklist" CASCADE;
  DROP TABLE "payload"."lessons_blocks_assignment" CASCADE;
  DROP TABLE "payload"."lessons_blocks_rich_text" CASCADE;
  DROP TABLE "payload"."lessons_sources" CASCADE;
  DROP TABLE "payload"."lessons" CASCADE;
  DROP TABLE "payload"."lessons_locales" CASCADE;
  DROP TABLE "payload"."_lessons_v_blocks_instruction_step" CASCADE;
  DROP TABLE "payload"."_lessons_v_blocks_image" CASCADE;
  DROP TABLE "payload"."_lessons_v_blocks_callout" CASCADE;
  DROP TABLE "payload"."_lessons_v_blocks_resource" CASCADE;
  DROP TABLE "payload"."_lessons_v_blocks_tool" CASCADE;
  DROP TABLE "payload"."_lessons_v_blocks_checklist_items" CASCADE;
  DROP TABLE "payload"."_lessons_v_blocks_checklist" CASCADE;
  DROP TABLE "payload"."_lessons_v_blocks_assignment" CASCADE;
  DROP TABLE "payload"."_lessons_v_blocks_rich_text" CASCADE;
  DROP TABLE "payload"."_lessons_v_version_sources" CASCADE;
  DROP TABLE "payload"."_lessons_v" CASCADE;
  DROP TABLE "payload"."_lessons_v_locales" CASCADE;
  DROP TABLE "payload"."resources" CASCADE;
  DROP TABLE "payload"."tools" CASCADE;
  DROP TABLE "payload"."tools_locales" CASCADE;
  DROP TABLE "payload"."media" CASCADE;
  DROP TABLE "payload"."media_locales" CASCADE;
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_categories_fk";
  
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_business_models_fk";
  
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_roadmaps_fk";
  
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_phases_fk";
  
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_modules_fk";
  
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_lessons_fk";
  
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_resources_fk";
  
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_tools_fk";
  
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_media_fk";
  
  DROP INDEX "payload"."payload_locked_documents_rels_categories_id_idx";
  DROP INDEX "payload"."payload_locked_documents_rels_business_models_id_idx";
  DROP INDEX "payload"."payload_locked_documents_rels_roadmaps_id_idx";
  DROP INDEX "payload"."payload_locked_documents_rels_phases_id_idx";
  DROP INDEX "payload"."payload_locked_documents_rels_modules_id_idx";
  DROP INDEX "payload"."payload_locked_documents_rels_lessons_id_idx";
  DROP INDEX "payload"."payload_locked_documents_rels_resources_id_idx";
  DROP INDEX "payload"."payload_locked_documents_rels_tools_id_idx";
  DROP INDEX "payload"."payload_locked_documents_rels_media_id_idx";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "categories_id";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "business_models_id";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "roadmaps_id";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "phases_id";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "modules_id";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "lessons_id";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "resources_id";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "tools_id";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "media_id";
  DROP TYPE "payload"."_locales";
  DROP TYPE "payload"."enum_business_models_tags_kind";
  DROP TYPE "payload"."enum_business_models_difficulty";
  DROP TYPE "payload"."enum_business_models_risk_level";
  DROP TYPE "payload"."enum_business_models_status";
  DROP TYPE "payload"."enum__business_models_v_version_tags_kind";
  DROP TYPE "payload"."enum__business_models_v_version_difficulty";
  DROP TYPE "payload"."enum__business_models_v_version_risk_level";
  DROP TYPE "payload"."enum__business_models_v_version_status";
  DROP TYPE "payload"."enum__business_models_v_published_locale";
  DROP TYPE "payload"."enum_roadmaps_status";
  DROP TYPE "payload"."enum__roadmaps_v_version_status";
  DROP TYPE "payload"."enum__roadmaps_v_published_locale";
  DROP TYPE "payload"."enum_phases_access_tier";
  DROP TYPE "payload"."enum_phases_status";
  DROP TYPE "payload"."enum__phases_v_version_access_tier";
  DROP TYPE "payload"."enum__phases_v_version_status";
  DROP TYPE "payload"."enum__phases_v_published_locale";
  DROP TYPE "payload"."enum_modules_status";
  DROP TYPE "payload"."enum__modules_v_version_status";
  DROP TYPE "payload"."enum__modules_v_published_locale";
  DROP TYPE "payload"."enum_lessons_blocks_callout_kind";
  DROP TYPE "payload"."enum_lessons_blocks_assignment_proof_type";
  DROP TYPE "payload"."enum_lessons_difficulty";
  DROP TYPE "payload"."enum_lessons_access_tier";
  DROP TYPE "payload"."enum_lessons_status";
  DROP TYPE "payload"."enum__lessons_v_blocks_callout_kind";
  DROP TYPE "payload"."enum__lessons_v_blocks_assignment_proof_type";
  DROP TYPE "payload"."enum__lessons_v_version_difficulty";
  DROP TYPE "payload"."enum__lessons_v_version_access_tier";
  DROP TYPE "payload"."enum__lessons_v_version_status";
  DROP TYPE "payload"."enum__lessons_v_published_locale";
  DROP TYPE "payload"."enum_resources_kind";
  DROP TYPE "payload"."enum_resources_language";
  DROP TYPE "payload"."enum_resources_link_status";
  DROP TYPE "payload"."enum_media_rights";`)
}
