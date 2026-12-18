# vehicle-detail
Opens a native `<dialog>` with details of the selected vehicle.
- Receives `vehicles`. Opens on `vehicle-list:selected`.
- Shows model, fuel type, MPG and an efficiency band.
- Bands (illustrative only, not an official rating):
  A+ >= 100, A >= 60, B >= 50, C >= 40, D < 40, "N/A" when MPG missing.
- Unknown id: dialog does not open.
- Closes with the Close button or Esc (native dialog behaviour).
- Emits `vehicle-detail:opened` with `{ id }`.
