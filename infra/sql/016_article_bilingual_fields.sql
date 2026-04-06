ALTER TABLE `articles`
  ADD COLUMN `title_en` VARCHAR(255) NULL AFTER `title`,
  ADD COLUMN `summary_en` VARCHAR(500) NULL AFTER `summary`,
  ADD COLUMN `content_en` LONGTEXT NULL AFTER `content`,
  ADD COLUMN `seo_title_en` VARCHAR(255) NULL AFTER `seo_title`,
  ADD COLUMN `seo_description_en` VARCHAR(500) NULL AFTER `seo_description`,
  ADD COLUMN `seo_keywords_en` VARCHAR(255) NULL AFTER `seo_keywords`;
