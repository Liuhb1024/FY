import type { PageData } from "./api";

export type SectionLocale = "zh" | "en";

function localizedFieldKey(key: string, locale: SectionLocale) {
  return locale === "en" ? `${key}_en` : key;
}

export function getSectionProps(
  page: PageData | null,
  sectionKey: string,
): Record<string, unknown> | null {
  if (!page) {
    return null;
  }

  const section = page.sections.find((item) => item.section_key === sectionKey && item.is_enabled);
  return section?.props_json ?? null;
}

export function getStringProp(
  props: Record<string, unknown> | null,
  key: string,
  fallback: string,
): string {
  const value = props?.[key];
  return typeof value === "string" && value.trim() ? value : fallback;
}

export function getLocalizedStringProp(
  props: Record<string, unknown> | null,
  key: string,
  fallback: string,
  locale: SectionLocale = "zh",
): string {
  return getStringProp(props, localizedFieldKey(key, locale), fallback);
}

export function getStringPropForLocale(
  props: Record<string, unknown> | null,
  key: string,
  fallback: string,
  locale: SectionLocale = "zh",
) {
  return locale === "en"
    ? getLocalizedStringProp(props, key, fallback, locale)
    : getStringProp(props, key, fallback);
}

export function getNumberProp(
  props: Record<string, unknown> | null,
  key: string,
  fallback: number,
): number {
  const value = props?.[key];
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

export function getBooleanProp(
  props: Record<string, unknown> | null,
  key: string,
  fallback: boolean,
): boolean {
  const value = props?.[key];
  return typeof value === "boolean" ? value : fallback;
}

export function getStringArrayProp(
  props: Record<string, unknown> | null,
  key: string,
  fallback: string[],
): string[] {
  const value = props?.[key];
  if (!Array.isArray(value)) {
    return fallback;
  }

  const items = value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
  return items.length > 0 ? items : fallback;
}

export function getLocalizedStringArrayProp(
  props: Record<string, unknown> | null,
  key: string,
  fallback: string[],
  locale: SectionLocale = "zh",
): string[] {
  return getStringArrayProp(props, localizedFieldKey(key, locale), fallback);
}

export function getStringArrayPropForLocale(
  props: Record<string, unknown> | null,
  key: string,
  fallback: string[],
  locale: SectionLocale = "zh",
) {
  return locale === "en"
    ? getLocalizedStringArrayProp(props, key, fallback, locale)
    : getStringArrayProp(props, key, fallback);
}

export type StoryBlock = {
  title: string;
  body: string;
};

export type KeyValueItem = {
  label: string;
  value: string;
};

export type HeroVisualStageItem = {
  id: string;
  enabled: boolean;
  mediaKind: "image" | "video";
  assetUrl: string;
  assetAlt: string;
  eyebrow: string;
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  sortOrder: number;
};

export type HeroTrustSignalItem = {
  label: string;
  value: string;
};

export type HeroVisualStage = {
  autoplay: boolean;
  transitionMs: number;
  items: HeroVisualStageItem[];
  trustSignals: HeroTrustSignalItem[];
};

export function getStoryBlocksProp(
  props: Record<string, unknown> | null,
  key: string,
  fallback: StoryBlock[],
): StoryBlock[] {
  const value = props?.[key];
  if (!Array.isArray(value)) {
    return fallback;
  }

  const items = value
    .map((item) => {
      if (!item || typeof item !== "object") {
        return null;
      }

      const title = "title" in item && typeof item.title === "string" ? item.title : null;
      const body = "body" in item && typeof item.body === "string" ? item.body : null;

      if (!title || !body) {
        return null;
      }

      return { title, body };
    })
    .filter((item): item is StoryBlock => Boolean(item));

  return items.length > 0 ? items : fallback;
}

export function getLocalizedStoryBlocksProp(
  props: Record<string, unknown> | null,
  key: string,
  fallback: StoryBlock[],
  locale: SectionLocale = "zh",
): StoryBlock[] {
  if (locale === "zh") {
    return getStoryBlocksProp(props, key, fallback);
  }

  const value = props?.[key];
  if (!Array.isArray(value)) {
    return fallback;
  }

  const items = value
    .map((item, index) => {
      if (!item || typeof item !== "object") {
        return null;
      }

      const fallbackItem = fallback[index] ?? { title: "", body: "" };
      const title = "title_en" in item && typeof item.title_en === "string" && item.title_en.trim()
        ? item.title_en
        : fallbackItem.title;
      const body = "body_en" in item && typeof item.body_en === "string" && item.body_en.trim()
        ? item.body_en
        : fallbackItem.body;

      if (!title || !body) {
        return null;
      }

      return { title, body };
    })
    .filter((item): item is StoryBlock => Boolean(item));

  return items.length > 0 ? items : fallback;
}

export function getStoryBlocksPropForLocale(
  props: Record<string, unknown> | null,
  key: string,
  fallback: StoryBlock[],
  locale: SectionLocale = "zh",
) {
  return locale === "en"
    ? getLocalizedStoryBlocksProp(props, key, fallback, locale)
    : getStoryBlocksProp(props, key, fallback);
}

export function getKeyValueItemsProp(
  props: Record<string, unknown> | null,
  key: string,
  fallback: KeyValueItem[],
): KeyValueItem[] {
  const value = props?.[key];
  if (!Array.isArray(value)) {
    return fallback;
  }

  const items = value
    .map((item) => {
      if (!item || typeof item !== "object") {
        return null;
      }

      const label = "label" in item && typeof item.label === "string" ? item.label : null;
      const itemValue = "value" in item && typeof item.value === "string" ? item.value : null;

      if (!label || !itemValue) {
        return null;
      }

      return { label, value: itemValue };
    })
    .filter((item): item is KeyValueItem => Boolean(item));

  return items.length > 0 ? items : fallback;
}

export function getLocalizedKeyValueItemsProp(
  props: Record<string, unknown> | null,
  key: string,
  fallback: KeyValueItem[],
  locale: SectionLocale = "zh",
): KeyValueItem[] {
  if (locale === "zh") {
    return getKeyValueItemsProp(props, key, fallback);
  }

  const value = props?.[key];
  if (!Array.isArray(value)) {
    return fallback;
  }

  const items = value
    .map((item, index) => {
      if (!item || typeof item !== "object") {
        return null;
      }

      const fallbackItem = fallback[index] ?? { label: "", value: "" };
      const label = "label_en" in item && typeof item.label_en === "string" && item.label_en.trim()
        ? item.label_en
        : fallbackItem.label;
      const itemValue = "value_en" in item && typeof item.value_en === "string" && item.value_en.trim()
        ? item.value_en
        : fallbackItem.value;

      if (!label || !itemValue) {
        return null;
      }

      return { label, value: itemValue };
    })
    .filter((item): item is KeyValueItem => Boolean(item));

  return items.length > 0 ? items : fallback;
}

function getLocalizedRecordString(
  record: Record<string, unknown>,
  key: string,
  locale: SectionLocale,
  fallback = "",
) {
  if (locale === "en") {
    const localizedValue = record[localizedFieldKey(key, locale)];
    if (typeof localizedValue === "string" && localizedValue.trim()) {
      return localizedValue;
    }
  }

  const value = record[key];
  return typeof value === "string" && value.trim() ? value : fallback;
}

export function getHeroVisualStageProp(
  props: Record<string, unknown> | null,
  locale: SectionLocale = "zh",
): HeroVisualStage {
  const transitionMs =
    typeof props?.transition_ms === "number" && Number.isFinite(props.transition_ms)
      ? props.transition_ms
      : 4800;

  const items = Array.isArray(props?.items)
    ? props.items
        .map((item) => {
          if (!item || typeof item !== "object" || Array.isArray(item)) {
            return null;
          }

          const record = item as Record<string, unknown>;
          const id = typeof record.id === "string" && record.id.trim() ? record.id : null;
          const enabled = typeof record.enabled === "boolean" ? record.enabled : true;
          const mediaKind = record.media_kind === "video" ? "video" : "image";
          const assetUrl = getLocalizedRecordString(record, "asset_url", locale);

          if (!id) {
            return null;
          }

          return {
            id,
            enabled,
            mediaKind,
            assetUrl,
            assetAlt: getLocalizedRecordString(record, "asset_alt", locale),
            eyebrow: getLocalizedRecordString(record, "eyebrow", locale),
            title: getLocalizedRecordString(record, "title", locale),
            body: getLocalizedRecordString(record, "body", locale),
            ctaLabel: getLocalizedRecordString(record, "cta_label", locale),
            ctaHref: typeof record.cta_href === "string" ? record.cta_href : "",
            sortOrder:
              typeof record.sort_order === "number" && Number.isFinite(record.sort_order)
                ? record.sort_order
                : 0,
          } satisfies HeroVisualStageItem;
        })
        .filter((item): item is HeroVisualStageItem => Boolean(item && item.enabled && item.assetUrl))
        .sort((left, right) => left.sortOrder - right.sortOrder)
    : [];

  const trustSignals = Array.isArray(props?.trust_signals)
    ? props.trust_signals
        .map((item) => {
          if (!item || typeof item !== "object" || Array.isArray(item)) {
            return null;
          }

          const record = item as Record<string, unknown>;
          const label = getLocalizedRecordString(record, "label", locale);
          const value = getLocalizedRecordString(record, "value", locale);

          if (!label || !value) {
            return null;
          }

          return { label, value } satisfies HeroTrustSignalItem;
        })
        .filter((item): item is HeroTrustSignalItem => Boolean(item))
    : [];

  return {
    autoplay: typeof props?.autoplay === "boolean" ? props.autoplay : false,
    transitionMs,
    items,
    trustSignals,
  };
}

export function getKeyValueItemsPropForLocale(
  props: Record<string, unknown> | null,
  key: string,
  fallback: KeyValueItem[],
  locale: SectionLocale = "zh",
) {
  return locale === "en"
    ? getLocalizedKeyValueItemsProp(props, key, fallback, locale)
    : getKeyValueItemsProp(props, key, fallback);
}
