# tabs
Accessible tabs following the WAI-ARIA tabs pattern.
- Options: `tabs: [{ id, label, paragraphs: string[] }]`.
- ArrowRight/ArrowLeft wrap around; Home/End jump to first/last.
- Roving tabindex: only the active tab is in the Tab order.
- Emits `tabs:changed` with `{ id }` when the active tab changes.
- Empty tabs list renders nothing.
