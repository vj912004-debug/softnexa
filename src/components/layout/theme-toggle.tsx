"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { applyTheme, readTheme, subscribeTheme, type ThemeChoice } from "@/lib/theme";

const next: Record<ThemeChoice, ThemeChoice> = { system: "light", light: "dark", dark: "system" };
const label: Record<ThemeChoice, string> = {
  system: "same as device",
  light: "light",
  dark: "dark",
};
const icons = { system: Monitor, light: Sun, dark: Moon };

export function ThemeToggle() {
  const choice = useSyncExternalStore(subscribeTheme, readTheme, () => "system" as const);
  const Icon = icons[choice];
  return (
    <button
      type="button"
      onClick={() => applyTheme(next[choice])}
      aria-label={`Theme: ${label[choice]}. Switch to ${label[next[choice]]}.`}
      title={`Theme: ${label[choice]}`}
      className="grid size-11 place-items-center rounded-sheet transition-colors hover:bg-panel"
    >
      <Icon className="size-5" aria-hidden="true" />
    </button>
  );
}
