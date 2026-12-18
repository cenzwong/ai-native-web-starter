# fuel-cost-calculator
Estimates annual fuel cost from distance, MPG (UK gallons) and fuel price.
- Inputs: miles per year (1..1,000,000), MPG (>0..1000), price per litre in £ (>0..10).
- Formula: litres = miles × 4.54609 / MPG; cost = litres × price.
- Results: litres to 1 dp, cost to 2 dp. Recalculated on every keystroke.
- Each invalid field shows its own error message; result hidden while invalid.
- On `vehicle-list:selected` with numeric mpg, pre-fills MPG.
- Emits `fuel-cost-calculator:calculated` on committed change (not every keystroke).
