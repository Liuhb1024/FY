export type HeroVisualMediaKind = "image" | "video";

export type HeroVisualStageItem = {
  id: string;
  enabled: boolean;
  mediaKind: HeroVisualMediaKind;
  assetUrl: string;
  assetUrlEn: string;
  assetAlt: string;
  assetAltEn: string;
  eyebrow: string;
  eyebrowEn: string;
  title: string;
  titleEn: string;
  body: string;
  bodyEn: string;
  ctaLabel: string;
  ctaLabelEn: string;
  ctaHref: string;
  sortOrder: number;
};

export type HeroTrustSignalItem = {
  label: string;
  labelEn: string;
  value: string;
  valueEn: string;
};

export type HeroVisualStageProps = {
  autoplay: boolean;
  transitionMs: number;
  items: HeroVisualStageItem[];
  trustSignals: HeroTrustSignalItem[];
};

const DEFAULT_TRANSITION_MS = 4800;

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return null;
  }

  return value as Record<string, unknown>;
}

function readString(record: Record<string, unknown>, key: string) {
  return typeof record[key] === "string" ? record[key].trim() : "";
}

function readBoolean(record: Record<string, unknown>, key: string, fallback = false) {
  return typeof record[key] === "boolean" ? record[key] : fallback;
}

function readNumber(record: Record<string, unknown>, key: string, fallback: number) {
  const value = record[key];
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function normalizeVisualItem(value: unknown): HeroVisualStageItem | null {
  const record = asRecord(value);
  if (!record) {
    return null;
  }

  const id = readString(record, "id");
  const assetUrl = readString(record, "asset_url");
  const mediaKind = readString(record, "media_kind") === "video" ? "video" : "image";

  if (!id) {
    return null;
  }

  return {
    id,
    enabled: readBoolean(record, "enabled", true),
    mediaKind,
    assetUrl,
    assetUrlEn: readString(record, "asset_url_en"),
    assetAlt: readString(record, "asset_alt"),
    assetAltEn: readString(record, "asset_alt_en"),
    eyebrow: readString(record, "eyebrow"),
    eyebrowEn: readString(record, "eyebrow_en"),
    title: readString(record, "title"),
    titleEn: readString(record, "title_en"),
    body: readString(record, "body"),
    bodyEn: readString(record, "body_en"),
    ctaLabel: readString(record, "cta_label"),
    ctaLabelEn: readString(record, "cta_label_en"),
    ctaHref: readString(record, "cta_href"),
    sortOrder: readNumber(record, "sort_order", 0),
  };
}

function normalizeTrustSignal(value: unknown): HeroTrustSignalItem | null {
  const record = asRecord(value);
  if (!record) {
    return null;
  }

  const label = readString(record, "label");
  const valueText = readString(record, "value");
  if (!label && !valueText) {
    return null;
  }

  return {
    label,
    labelEn: readString(record, "label_en"),
    value: valueText,
    valueEn: readString(record, "value_en"),
  };
}

export function createEmptyHeroVisualItem(index = 0): HeroVisualStageItem {
  return {
    id: `hero-visual-${Date.now()}-${index}`,
    enabled: true,
    mediaKind: "image",
    assetUrl: "",
    assetUrlEn: "",
    assetAlt: "",
    assetAltEn: "",
    eyebrow: "",
    eyebrowEn: "",
    title: "",
    titleEn: "",
    body: "",
    bodyEn: "",
    ctaLabel: "",
    ctaLabelEn: "",
    ctaHref: "",
    sortOrder: index + 1,
  };
}

export function createEmptyHeroTrustSignal(): HeroTrustSignalItem {
  return {
    label: "",
    labelEn: "",
    value: "",
    valueEn: "",
  };
}

export function normalizeHeroVisualStageProps(value: unknown): HeroVisualStageProps {
  const record = asRecord(value);
  if (!record) {
    return {
      autoplay: false,
      transitionMs: DEFAULT_TRANSITION_MS,
      items: [],
      trustSignals: [],
    };
  }

  const items = Array.isArray(record.items)
    ? record.items
        .map((item) => normalizeVisualItem(item))
        .filter((item): item is HeroVisualStageItem => Boolean(item))
        .sort((left, right) => left.sortOrder - right.sortOrder)
    : [];

  const trustSignals = Array.isArray(record.trust_signals)
    ? record.trust_signals
        .map((item) => normalizeTrustSignal(item))
        .filter((item): item is HeroTrustSignalItem => Boolean(item))
    : [];

  return {
    autoplay: readBoolean(record, "autoplay", false),
    transitionMs: readNumber(record, "transition_ms", DEFAULT_TRANSITION_MS),
    items,
    trustSignals,
  };
}

export function serializeHeroVisualStageProps(value: HeroVisualStageProps) {
  return {
    autoplay: value.autoplay,
    transition_ms: value.transitionMs,
    items: value.items.map((item) => ({
      id: item.id,
      enabled: item.enabled,
      media_kind: item.mediaKind,
      asset_url: item.assetUrl,
      asset_url_en: item.assetUrlEn,
      asset_alt: item.assetAlt,
      asset_alt_en: item.assetAltEn,
      eyebrow: item.eyebrow,
      eyebrow_en: item.eyebrowEn,
      title: item.title,
      title_en: item.titleEn,
      body: item.body,
      body_en: item.bodyEn,
      cta_label: item.ctaLabel,
      cta_label_en: item.ctaLabelEn,
      cta_href: item.ctaHref,
      sort_order: item.sortOrder,
    })),
    trust_signals: value.trustSignals.map((item) => ({
      label: item.label,
      label_en: item.labelEn,
      value: item.value,
      value_en: item.valueEn,
    })),
  };
}
