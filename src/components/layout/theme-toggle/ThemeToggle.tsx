"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import {
	applyTheme,
	getSystemTheme,
	readSavedTheme,
	saveTheme,
	type Theme,
} from "@/utils/theme";

// The icon is the theme a click switches to.
const ICONS = { light: FiSun, dark: FiMoon } as const;

export function ThemeToggle() {
	const t = useTranslations("layout.theme");
	const [theme, setTheme] = useState<Theme | null>(null);

	useEffect(() => {
		const saved = readSavedTheme();
		setTheme(applyTheme(saved ?? getSystemTheme()));
		if (saved) return;

		const mq = window.matchMedia("(prefers-color-scheme: dark)");
		const syncWithSystem = () => {
			if (readSavedTheme()) return;
			setTheme(applyTheme(getSystemTheme()));
		};
		mq.addEventListener("change", syncWithSystem);
		return () => mq.removeEventListener("change", syncWithSystem);
	}, []);

	const next: Theme = theme === "dark" ? "light" : "dark";
	const Icon = ICONS[next];
	const label = next === "dark" ? t("toDark") : t("toLight");

	const toggleTheme = () => {
		saveTheme(next);
		setTheme(applyTheme(next));
	};

	return (
		<button
			type="button"
			onClick={toggleTheme}
			aria-label={label}
			title={label}
			className={`control flex h-10 w-10 items-center justify-center ${
				theme ? "" : "invisible"
			}`}
		>
			<Icon className="h-4 w-4 text-ink-2" strokeWidth={1.5} />
		</button>
	);
}
