# vehicle-filter

## Purpose
Lets the user narrow the vehicle list by model name and fuel type.

## Behaviour
- Text input "Model": free text search.
- Select "Fuel type": all | petrol | hybrid | electric.
- On every change, emit `vehicle-filter:changed` with a normalised filter.

## Normalisation rules (tested in logic.test.js)
- `query` is trimmed and limited to 100 characters.
- Non-string `query` becomes "".
- Unknown `fuelType` becomes "all".

## Does NOT
- Filter data itself (that is vehicle-list's job).
- Know anything about how results are displayed.
