export type Theme = "light" | "dark";

const KEY = "theme";

export const isTheme = (value: string | null): value is Theme =>
	value === "light" || value === "dark";

export const getSystemTheme = (): Theme =>
	window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

export const readSavedTheme = (): Theme | null => {
	try {
		const saved = localStorage.getItem(KEY);
		return isTheme(saved) ? saved : null;
	} catch {
		return null;
	}
};

export const saveTheme = (theme: Theme) => {
	try {
		localStorage.setItem(KEY, theme);
	} catch {
		// Private mode: the choice just lasts until the page closes.
	}
};

export const applyTheme = (theme: Theme) => {
	const root = document.documentElement;
	root.classList.add("theme-switching");
	root.classList.remove("light", "dark");
	root.classList.add(theme);
	setTimeout(() => root.classList.remove("theme-switching"), 150);
	return theme;
};

// Runs before paint so a dark system never flashes light. Follows the system until a choice is saved.
export const THEME_SCRIPT = `(function(){
  var t;try{t=localStorage.getItem('${KEY}')}catch(e){}
  var d=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme:dark)').matches);
  var r=document.documentElement;
  r.classList.remove('light','dark');
  r.classList.add(d?'dark':'light');
})();`;
