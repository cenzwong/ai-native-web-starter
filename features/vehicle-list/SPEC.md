# vehicle-list

## Purpose
Shows vehicles in a table, sorted by fuel efficiency, with a summary line.

## Behaviour
- Receives `vehicles` via mount options.
- Listens to `vehicle-filter:changed` and re-renders.
- Model search is case-insensitive and matches any part of the model name.
- Sorted by MPG, highest first. Vehicles without MPG go last.
- Summary: "N vehicles · average X MPG" (1 decimal place).
- Empty result shows "No vehicles match your filter."

## Edge cases (tested)
- Empty vehicle list -> count 0, average null.
- Missing or non-numeric mpg -> excluded from average, sorted last.
- Does not mutate the input array.

## Does NOT
- Render filter controls.
- Fetch data.
