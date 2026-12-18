export const THEMES = ["system", "light", "dark"];
export const normalizeTheme = (value) => (THEMES.includes(value) ? value : "system");
export const nextTheme = (current) => THEMES[(THEMES.indexOf(normalizeTheme(current)) + 1) % THEMES.length];
