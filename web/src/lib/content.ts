import type { ArticleData } from "./api";
import { getLocalizedRecordText } from "./locale-text";
import type { SiteLocale } from "./site-locale";

function stripHtml(html: string) {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function containsChinese(text: string) {
  return /[\u4e00-\u9fff]/.test(text);
}

export function estimateReadingMinutes(content: string) {
  const text = stripHtml(content);
  if (!text) {
    return 1;
  }

  const chineseChars = (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const latinWords = text
    .replace(/[\u4e00-\u9fff]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;

  const weightedUnits = chineseChars / 320 + latinWords / 220;
  return Math.max(1, Math.ceil(weightedUnits));
}

export function getLocalizedArticleText(
  article: ArticleData,
  field: "title" | "summary" | "content",
  locale: SiteLocale,
) {
  return getLocalizedRecordText(article, field, locale);
}

export function getLocalizedCategoryName(
  category: ArticleData["category"],
  locale: SiteLocale,
  fallback: string,
) {
  if (!category) {
    return fallback;
  }

  return getLocalizedRecordText(category, "name", locale, fallback);
}

export function getLocalizedTagName(
  tag: ArticleData["tags"][number],
  locale: SiteLocale,
) {
  return getLocalizedRecordText(tag, "name", locale, "Topic");
}

export function getEnglishDisplayText(
  value: string | null | undefined,
  fallback: string,
) {
  if (!value) {
    return fallback;
  }

  const text = value.trim();
  if (!text || containsChinese(text)) {
    return fallback;
  }

  return text;
}
