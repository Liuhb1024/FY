ALTER TABLE `pages`
  ADD COLUMN `translation_status_en` VARCHAR(32) NOT NULL DEFAULT 'not_translated' AFTER `seo_keywords_en`,
  ADD COLUMN `translation_source_en` VARCHAR(32) DEFAULT NULL AFTER `translation_status_en`,
  ADD COLUMN `translation_model_en` VARCHAR(100) DEFAULT NULL AFTER `translation_source_en`,
  ADD COLUMN `translation_updated_at` DATETIME DEFAULT NULL AFTER `translation_model_en`;

ALTER TABLE `articles`
  ADD COLUMN `translation_status_en` VARCHAR(32) NOT NULL DEFAULT 'not_translated' AFTER `seo_keywords_en`,
  ADD COLUMN `translation_source_en` VARCHAR(32) DEFAULT NULL AFTER `translation_status_en`,
  ADD COLUMN `translation_model_en` VARCHAR(100) DEFAULT NULL AFTER `translation_source_en`,
  ADD COLUMN `translation_updated_at` DATETIME DEFAULT NULL AFTER `translation_model_en`;

ALTER TABLE `milestones`
  ADD COLUMN `translation_status_en` VARCHAR(32) NOT NULL DEFAULT 'not_translated' AFTER `location_en`,
  ADD COLUMN `translation_source_en` VARCHAR(32) DEFAULT NULL AFTER `translation_status_en`,
  ADD COLUMN `translation_model_en` VARCHAR(100) DEFAULT NULL AFTER `translation_source_en`,
  ADD COLUMN `translation_updated_at` DATETIME DEFAULT NULL AFTER `translation_model_en`;
