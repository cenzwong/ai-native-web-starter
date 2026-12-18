# theme-toggle
Cycles the colour theme: system -> light -> dark -> system.
- "system" removes `data-theme` from <html> so the OS preference applies.
- Remembers the choice in localStorage; if storage is unavailable it still works for the session.
- Unknown stored value is treated as "system".
- Emits `theme-toggle:changed` with `{ theme }`.
