# event-log
Live view of events on the bus. Makes the architecture visible.
- Listens to every event in `WATCHED_EVENTS` (must equal contract.json "consumes"; a test enforces this).
- Newest first, max 12 entries. Detail shown as JSON, truncated to 100 chars.
- "Clear" empties the log.
