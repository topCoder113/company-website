export const THEME_STORAGE_KEY = "nebro-theme";

export type Theme = "light" | "dark";

export const THEME_BACKGROUND: Record<Theme, string> = {
  light: "#F7F9F2",
  dark: "#0F1720",
};

export function normalizeTheme(value: string | null | undefined): Theme {
  return value === "dark" ? "dark" : "light";
}
