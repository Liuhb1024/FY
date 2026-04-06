import type { ReactNode } from "react";
import {
  ApartmentOutlined,
  AppstoreOutlined,
  DashboardOutlined,
  FileTextOutlined,
  HomeOutlined,
  InfoCircleOutlined,
  LinkOutlined,
  NotificationOutlined,
  PhoneOutlined,
  PictureOutlined,
  PlaySquareOutlined,
  SettingOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import type { ProLayoutProps } from "@ant-design/pro-components";

import { portalPageBlueprints } from "./portal-blueprints";

const portalPageLabels: Record<string, string> = {
  home: "首页",
  about: "关于风云",
  culture: "英歌文化",
  contact: "联系合作",
};

const portalPageIconMap: Record<string, ReactNode> = {
  home: <HomeOutlined />,
  about: <InfoCircleOutlined />,
  culture: <NotificationOutlined />,
  contact: <PhoneOutlined />,
};

const primaryPortalPages = new Set(Object.keys(portalPageLabels));

export function createAdminRouteTree(): ProLayoutProps["route"] {
  return {
    routes: [
      { path: "/overview", name: "总览", icon: <DashboardOutlined /> },
      {
        path: "/portal",
        name: "门户网站",
        icon: <AppstoreOutlined />,
        routes: portalPageBlueprints
          .filter((item) => primaryPortalPages.has(item.pageKey))
          .map((item) => ({
            path: `/portal/${item.pageKey}`,
            name: portalPageLabels[item.pageKey] ?? item.label,
            icon: portalPageIconMap[item.pageKey],
          })),
      },
      {
        path: "/content",
        name: "内容运营",
        icon: <PictureOutlined />,
        routes: [
          { path: "/assets/articles", name: "新闻动态", icon: <FileTextOutlined /> },
          { path: "/assets/images", name: "风采媒体", icon: <PictureOutlined /> },
          { path: "/assets/videos", name: "视频素材", icon: <PlaySquareOutlined /> },
          { path: "/assets/documents", name: "资料文件", icon: <FileTextOutlined /> },
          { path: "/assets/milestones", name: "里程碑", icon: <ApartmentOutlined /> },
        ],
      },
      {
        path: "/operations",
        name: "线索管理",
        icon: <TeamOutlined />,
        routes: [
          { path: "/operations/leads", name: "合作线索", icon: <TeamOutlined /> },
          { path: "/operations/analytics", name: "站点观察", icon: <NotificationOutlined /> },
        ],
      },
      {
        path: "/system",
        name: "系统设置",
        icon: <SettingOutlined />,
        routes: [
          { path: "/system/navigation", name: "导航与页脚", icon: <LinkOutlined /> },
          { path: "/system/settings", name: "联系方式与社媒", icon: <SettingOutlined /> },
          { path: "/system/seo", name: "SEO 基础", icon: <NotificationOutlined /> },
        ],
      },
    ],
  };
}
