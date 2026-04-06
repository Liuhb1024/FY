import { useCallback, useEffect, useState, type Dispatch, type SetStateAction } from "react";

import { isApiRequestError, request } from "../lib/api";
import { API_BASE_URL, TOKEN_KEY } from "../lib/constants";
import {
  createEmptyDashboardState,
  createLeadDrafts,
  createNavigationDrafts,
  createPageDrafts,
  createSectionDrafts,
  createSettingsDrafts,
} from "../lib/dashboard";
import type {
  ArticleCategory,
  ArticleTag,
  DashboardState,
  LeadDraft,
  LeadItem,
  LoginResponse,
  ArticleItem,
  MediaItem,
  MilestoneItem,
  NavigationDraft,
  NavigationItem,
  PageDraft,
  PageItem,
  SectionDraft,
  SiteSettingDraft,
  SiteSettingGroup,
  VisitAnalytics,
  VisitOverview,
} from "../lib/types";

type UseAdminBootstrapArgs = {
  resetForms: () => void;
  setLeadDrafts: Dispatch<SetStateAction<Record<number, LeadDraft>>>;
  setNavigationDrafts: Dispatch<SetStateAction<Record<number, NavigationDraft>>>;
  setPageDrafts: Dispatch<SetStateAction<Record<string, PageDraft>>>;
  setSectionDrafts: Dispatch<SetStateAction<Record<number, SectionDraft>>>;
  setSettingsDrafts: Dispatch<
    SetStateAction<Record<string, Record<string, SiteSettingDraft>>>
  >;
};

export function useAdminBootstrap({
  resetForms,
  setLeadDrafts,
  setNavigationDrafts,
  setPageDrafts,
  setSectionDrafts,
  setSettingsDrafts,
}: UseAdminBootstrapArgs) {
  const [token, setToken] = useState<string>(() => localStorage.getItem(TOKEN_KEY) ?? "");
  const [currentUser, setCurrentUser] = useState<LoginResponse["user"] | null>(null);
  const [dashboard, setDashboard] = useState<DashboardState>(createEmptyDashboardState);
  const [loading, setLoading] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);
  const [errorText, setErrorText] = useState("");

  function isAuthenticationError(error: unknown) {
    return isApiRequestError(error) && (error.status === 401 || error.status === 403);
  }

  const loadDashboard = useCallback(
    async (activeToken: string) => {
      setLoading(true);
      setErrorText("");

      try {
        const me = await request<LoginResponse["user"]>("/api/auth/me", activeToken);
        setCurrentUser(me);

        const [
          pages,
          leads,
          media,
          articles,
          categories,
          tags,
          navigationItems,
          contactSettingsGroup,
          socialSettingsGroup,
          visitOverview,
          milestones,
        ] = await Promise.all([
          request<PageItem[]>("/api/admin/pages", activeToken),
          request<LeadItem[]>("/api/admin/leads", activeToken),
          request<MediaItem[]>("/api/admin/media", activeToken),
          request<ArticleItem[]>("/api/admin/articles", activeToken),
          request<ArticleCategory[]>("/api/admin/article-categories", activeToken),
          request<ArticleTag[]>("/api/admin/article-tags", activeToken),
          request<NavigationItem[]>("/api/admin/navigation-items", activeToken),
          request<SiteSettingGroup>("/api/admin/site-settings/contact", activeToken),
          request<SiteSettingGroup>("/api/admin/site-settings/social", activeToken),
          request<VisitOverview>("/api/admin/visit-events/overview", activeToken),
          request<MilestoneItem[]>("/api/admin/milestones", activeToken),
        ]);

        let visitAnalytics: VisitAnalytics = { daily: [], devices: [] };
        let bootstrapWarning = "";

        try {
          visitAnalytics = await request<VisitAnalytics>("/api/admin/visit-events/analytics", activeToken);
        } catch (error) {
          if (isAuthenticationError(error)) {
            throw error;
          }
          bootstrapWarning = "访问分析暂时不可用，已使用基础数据进入后台。";
        }

        setDashboard({
          pages,
          leads,
          media,
          articles,
          categories,
          tags,
          navigationItems,
          contactSettings: contactSettingsGroup.items,
          socialSettings: socialSettingsGroup.items,
          visitOverview,
          visitAnalytics,
          milestones,
        });
        setLeadDrafts(createLeadDrafts(leads));
        setPageDrafts(createPageDrafts(pages));
        setSectionDrafts(createSectionDrafts(pages));
        setNavigationDrafts(createNavigationDrafts(navigationItems));
        setSettingsDrafts(createSettingsDrafts(contactSettingsGroup, socialSettingsGroup));
        if (bootstrapWarning) {
          setErrorText(bootstrapWarning);
        }
      } catch (error) {
        if (isAuthenticationError(error)) {
          localStorage.removeItem(TOKEN_KEY);
          setToken("");
          setCurrentUser(null);
          setErrorText("后台凭证已失效，请重新登录。");
        } else {
          setErrorText("后台数据同步失败，请刷新重试。");
        }
      } finally {
        setLoading(false);
      }
    },
    [
      setLeadDrafts,
      setNavigationDrafts,
      setPageDrafts,
      setSectionDrafts,
      setSettingsDrafts,
    ],
  );

  useEffect(() => {
    if (!token) {
      return;
    }

    void loadDashboard(token);
  }, [loadDashboard, token]);

  async function handleLogin(
    values: { username: string; password: string },
    onSuccess?: () => void,
  ) {
    setLoggingIn(true);
    setErrorText("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error("login_failed");
      }

      const data = (await response.json()) as LoginResponse;
      localStorage.setItem(TOKEN_KEY, data.access_token);
      setCurrentUser(data.user);
      setToken(data.access_token);
      onSuccess?.();
    } catch {
      setErrorText("账号或密码不正确。");
    } finally {
      setLoggingIn(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem(TOKEN_KEY);
    setToken("");
    setCurrentUser(null);
    setDashboard(createEmptyDashboardState());
    setLeadDrafts({});
    setPageDrafts({});
    setSectionDrafts({});
    setNavigationDrafts({});
    setSettingsDrafts({});
    setErrorText("");
    resetForms();
  }

  return {
    currentUser,
    dashboard,
    errorText,
    handleLogin,
    handleLogout,
    loadDashboard,
    loading,
    loggingIn,
    setDashboard,
    token,
  };
}
