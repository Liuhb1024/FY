import type { SiteSettingGroup } from "./api";

export type QrCodeEntry = {
  platform: string;
  label: string;
  imageUrl: string;
  note: string;
};

export function groupToRecord(group: SiteSettingGroup | null): Record<string, string> {
  if (!group) {
    return {};
  }

  return Object.fromEntries(
    group.items.map((item) => [item.setting_key, typeof item.value_json === "string" ? item.value_json : JSON.stringify(item.value_json)]),
  );
}

export function getGroupValue<T>(group: SiteSettingGroup | null, settingKey: string, fallback: T): T {
  if (!group) {
    return fallback;
  }

  const item = group.items.find((entry) => entry.setting_key === settingKey);
  if (!item) {
    return fallback;
  }

  return (item.value_json as T) ?? fallback;
}

export function getQrCodeMatrix(group: SiteSettingGroup | null): QrCodeEntry[] {
  const rawValue = getGroupValue<unknown>(group, "qr_code_matrix", []);
  if (!Array.isArray(rawValue)) {
    return [];
  }

  return rawValue
    .map((item) => {
      if (!item || typeof item !== "object") {
        return null;
      }

      const platform = "platform" in item && typeof item.platform === "string" ? item.platform : "";
      const label = "label" in item && typeof item.label === "string" ? item.label : "";
      const imageUrl = "imageUrl" in item && typeof item.imageUrl === "string" ? item.imageUrl : "";
      const note = "note" in item && typeof item.note === "string" ? item.note : "";

      return { platform, label, imageUrl, note };
    })
    .filter((item): item is QrCodeEntry => Boolean(item));
}
