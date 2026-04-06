UPDATE `pages`
SET
  `name` = '动态中心',
  `title` = '动态中心'
WHERE `page_key` = 'news';

UPDATE `navigation_items` AS nav
INNER JOIN `pages` AS p ON p.`id` = nav.`page_id`
SET nav.`title` = '动态中心'
WHERE p.`page_key` = 'news';

UPDATE `navigation_items` AS nav
INNER JOIN `pages` AS p ON p.`id` = nav.`page_id`
SET
  nav.`is_visible` = 0,
  nav.`sort_order` = 99
WHERE p.`page_key` = 'events';
