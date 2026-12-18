# vehicle-list
Table of vehicles sorted by MPG (highest first), with a summary line.
- Receives `vehicles` via mount options. Re-renders on `vehicle-filter:changed`.
- Each row has a "Details" button that emits `vehicle-list:selected` with `{ id, model, mpg }`.
- Summary: "1 vehicle" / "N vehicles", plus " · average X MPG" when available.
- Empty result: "No vehicles match your filter."
Filtering/sorting rules live in `domain/vehicles.js`.
Does NOT: render filters, fetch data, show details.
