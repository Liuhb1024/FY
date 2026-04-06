ALTER TABLE `article_categories`
  ADD COLUMN `name_en` VARCHAR(100) NULL AFTER `name`;

ALTER TABLE `article_tags`
  ADD COLUMN `name_en` VARCHAR(100) NULL AFTER `name`;

UPDATE `article_categories`
SET `name_en` = CASE
  WHEN `slug` = 'news' THEN 'News'
  WHEN `slug` = 'performance' THEN 'Performance'
  WHEN `slug` = 'culture' THEN 'Culture'
  ELSE `name_en`
END
WHERE `name_en` IS NULL OR `name_en` = '';
