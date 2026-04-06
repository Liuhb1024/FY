import { portalPageOrder } from "./portal-blueprints";

const baseWorkspacePathMap: Record<string, string> = {
  overview: "/overview",
  navigation: "/system/navigation",
  articles: "/assets/articles",
  "assets:images": "/assets/images",
  "assets:videos": "/assets/videos",
  "assets:documents": "/assets/documents",
  milestones: "/assets/milestones",
  leads: "/operations/leads",
  analytics: "/operations/analytics",
  settings: "/system/settings",
  seo: "/system/seo",
};

const workspaceAliases: Record<string, string> = {
  "/portal/navigation": "navigation",
  "/system/navigation": "navigation",
};

export function createWorkspacePathMap() {
  return {
    ...baseWorkspacePathMap,
    ...Object.fromEntries(portalPageOrder.map((pageKey) => [`portal:${pageKey}`, `/portal/${pageKey}`])),
  };
}

export function getWorkspacePath(workspace: string) {
  return createWorkspacePathMap()[workspace] ?? "/overview";
}

export function getWorkspaceFromPath(path?: string) {
  if (!path) {
    return "overview";
  }

  const aliasWorkspace = workspaceAliases[path];
  if (aliasWorkspace) {
    return aliasWorkspace;
  }

  const entry = Object.entries(createWorkspacePathMap()).find(([, value]) => value === path);
  return entry?.[0] ?? "overview";
}
