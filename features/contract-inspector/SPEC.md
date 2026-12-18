# contract-inspector
Shows the system's architecture, derived from contract.json files (architecture as data).
- Options: `contracts: Contract[]`.
- Builds an event graph: one edge per (emitter, consumer, event).
- Lists "orphan" events (consumed, never emitted) and "unused" events (emitted, never consumed).
- Self-edges are not drawn.
