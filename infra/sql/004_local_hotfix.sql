SET NAMES utf8mb4;

USE `fengyun`;

UPDATE `navigation_items`
SET `title` = '首页'
WHERE `path` = '/';

UPDATE `navigation_items`
SET `title` = '关于我们'
WHERE `path` = '/about';

UPDATE `navigation_items`
SET `title` = '英歌文化'
WHERE `path` = '/culture';

UPDATE `navigation_items`
SET `title` = '资讯中心'
WHERE `path` = '/news';

UPDATE `navigation_items`
SET `title` = '风采展示'
WHERE `path` = '/media';

UPDATE `navigation_items`
SET `title` = '演出与活动'
WHERE `path` = '/events';

UPDATE `navigation_items`
SET `title` = '联系合作'
WHERE `path` = '/contact';

UPDATE `navigation_items`
SET `title` = '团队成员'
WHERE `path` = '/team';

UPDATE `admin_users`
SET
  `password_hash` = '$2b$12$UlNCjkinu6/IXW96UYGLTuvKTgXjwA/BT2Ran2wF1EcCqh/2WuEz.',
  `display_name` = '超级管理员',
  `status` = 'active'
WHERE `username` = 'admin';
