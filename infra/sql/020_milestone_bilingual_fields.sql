ALTER TABLE `milestones`
  ADD COLUMN `title_en` VARCHAR(255) DEFAULT NULL AFTER `title`,
  ADD COLUMN `description_en` TEXT DEFAULT NULL AFTER `description`,
  ADD COLUMN `location_en` VARCHAR(150) DEFAULT NULL AFTER `location`;

UPDATE `milestones`
SET
  `title_en` = CASE `title`
    WHEN '风云英歌队官网重构启动' THEN 'Fengyun official website rebuild begins'
    WHEN '核心页面与后台主链路打通' THEN 'Core portal pages and admin workflow connected'
    WHEN 'COS 媒体链路完成联调' THEN 'COS media pipeline validated end to end'
    ELSE `title_en`
  END,
  `description_en` = CASE `title`
    WHEN '风云英歌队官网重构启动' THEN 'A new rebuild cycle officially began with brand presentation, lead conversion and content accumulation as the core goals.'
    WHEN '核心页面与后台主链路打通' THEN 'The homepage, about, culture, newsroom, media, events, contact flow and admin publishing workflow were all connected into one operating chain.'
    WHEN 'COS 媒体链路完成联调' THEN 'Tencent COS upload, media registration and portal delivery were validated together and are ready for real production assets.'
    ELSE `description_en`
  END,
  `location_en` = CASE `location`
    WHEN '潮汕' THEN 'Chaoshan'
    WHEN '广州' THEN 'Guangzhou'
    ELSE `location_en`
  END
WHERE `deleted_at` IS NULL;
