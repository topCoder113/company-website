"use client";

import { useEffect } from "react";
import {
  normalizeTheme,
  THEME_BACKGROUND,
  THEME_STORAGE_KEY,
  type Theme,
} from "@/lib/theme";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.style.backgroundColor = THEME_BACKGROUND[theme];
  root.style.colorScheme = theme;
}

export default function ThemeToggle() {
  useEffect(() => {
    function syncTheme(event: StorageEvent) {
      if (event.key !== THEME_STORAGE_KEY) return;
      applyTheme(normalizeTheme(event.newValue));
    }

    window.addEventListener("storage", syncTheme);
    return () => window.removeEventListener("storage", syncTheme);
  }, []);

  function toggleTheme(event: React.MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    const nextTheme =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "light"
        : "dark";

    applyTheme(nextTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (error) {
      console.error("Failed to save the selected theme:", error);
    }
  }

  return (
    <button
      id="theme-toggle"
      type="button"
      aria-label="Toggle dark mode"
      title="Toggle theme"
      onClick={toggleTheme}
    />
  );
}
