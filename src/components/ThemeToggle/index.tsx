"use client";

import { memo, useCallback, useEffect, useState } from "react";
import { applyTheme, ICONS, isTheme } from "./theme";

type Resolved = "light" | "dark";

const ThemeToggle = () => {
	const [theme, setTheme] = useState<Resolved | null>(null);

	useEffect(() => {
		const saved = localStorage.getItem("theme");
		const explicit = isTheme(saved);
		setTheme(applyTheme(explicit ? saved : "system"));
		if (explicit) return;

		const mq = window.matchMedia("(prefers-color-scheme: dark)");
		const onChange = () => setTheme(applyTheme("system"));
		mq.addEventListener("change", onChange);
		return () => mq.removeEventListener("change", onChange);
	}, []);

	const toggle = useCallback(() => {
		const next: Resolved = theme === "dark" ? "light" : "dark";
		localStorage.setItem("theme", next);
		setTheme(applyTheme(next));
	}, [theme]);

	const next: Resolved = theme === "dark" ? "light" : "dark";
	const Icon = ICONS[next];

	return (
		<button
			type="button"
			onClick={toggle}
			aria-label={`Switch to ${next} theme`}
			title={`Switch to ${next} theme`}
			className={`control flex h-10 w-10 items-center justify-center ${
				theme ? "" : "invisible"
			}`}
		>
			<Icon className="h-4 w-4 text-ink-2" strokeWidth={1.5} />
		</button>
	);
};

export default memo(ThemeToggle);
