import { FiMoon, FiSun } from "react-icons/fi";
import type { ThemeMode } from "@/types";

export const ICONS = { light: FiSun, dark: FiMoon } as const;

export const isTheme = (v: string | null): v is "light" | "dark" =>
	v === "light" || v === "dark";

export const systemTheme = (): "light" | "dark" =>
	window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

export const applyTheme = (t: ThemeMode) => {
	const root = document.documentElement;
	const resolved = t === "system" ? systemTheme() : t;
	root.classList.add("theme-switching");
	root.classList.remove("light", "dark");
	root.classList.add(resolved);
	setTimeout(() => root.classList.remove("theme-switching"), 150);
	return resolved;
};
