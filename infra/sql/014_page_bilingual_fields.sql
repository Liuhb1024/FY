ALTER TABLE `pages`
  ADD COLUMN `title_en` VARCHAR(255) NULL AFTER `title`,
  ADD COLUMN `subtitle_en` VARCHAR(255) NULL AFTER `subtitle`,
  ADD COLUMN `summary_en` VARCHAR(500) NULL AFTER `summary`,
  ADD COLUMN `seo_title_en` VARCHAR(255) NULL AFTER `seo_title`,
  ADD COLUMN `seo_description_en` VARCHAR(500) NULL AFTER `seo_description`,
  ADD COLUMN `seo_keywords_en` VARCHAR(255) NULL AFTER `seo_keywords`;
