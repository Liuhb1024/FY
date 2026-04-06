ALTER TABLE `navigation_items`
  ADD COLUMN `title_en` VARCHAR(100) NULL AFTER `title`;

UPDATE `navigation_items`
SET `title_en` = CASE
  WHEN `path` = '/' THEN 'Home'
  WHEN `path` = '/about' THEN 'About'
  WHEN `path` = '/culture' THEN 'Culture'
  WHEN `path` = '/news' THEN 'News'
  WHEN `path` = '/media' THEN 'Media'
  WHEN `path` = '/contact' THEN 'Contact'
  WHEN `path` = '/team' THEN 'Team'
  WHEN `path` = '/events' THEN 'Events'
  ELSE `title_en`
END
WHERE `title_en` IS NULL OR `title_en` = '';
