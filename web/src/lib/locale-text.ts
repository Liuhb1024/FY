import type { SiteLocale } from "./site-locale";
import { isEnglishLocale } from "./site-locale";

type LocalizedRecord = Record<string, unknown>;

export function getLocalizedRecordText(
  record: LocalizedRecord | null | undefined,
  field: string,
  locale: SiteLocale,
  fallback = "",
) {
  if (!record) {
    return fallback;
  }

  if (isEnglishLocale(locale)) {
    const englishValue = record[`${field}_en`];
    if (typeof englishValue === "string" && englishValue.trim()) {
      return englishValue;
    }
  }

  const baseValue = record[field];
  if (typeof baseValue === "string" && baseValue.trim()) {
    return baseValue;
  }

  return fallback;
}
