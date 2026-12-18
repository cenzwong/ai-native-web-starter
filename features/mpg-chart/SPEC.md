# mpg-chart
Horizontal SVG bar chart of MPG. Hand-written SVG, no chart library.
- Receives `vehicles`. Re-renders on `vehicle-filter:changed`.
- Only vehicles with a numeric MPG are drawn, highest first.
- Bar length is proportional to the highest MPG in the current selection (0..1).
- Empty selection: "Nothing to chart."
- Chart has role="img" and an aria-label summarising the data.
