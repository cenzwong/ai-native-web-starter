# AGENTS.md — Rules for AI agents working in this repo

This project uses NO framework and NO runtime dependencies.
The browser platform (HTML, CSS, DOM, ES modules) is the framework.
Rules are enforced by `npm run check`. If the check fails, your change is not done.

## 1. Source of truth
- `SPEC.md` + `contract.json` + `logic.test.js` define a feature.
- `index.js` and `logic.js` are disposable. You may rewrite them freely
  as long as the tests and checks pass.
- To change behaviour: update SPEC.md and tests FIRST, then the code.

## 2. Feature structure (required)
Every folder in `features/` must contain:
| File            | Purpose                                         |
|-----------------|-------------------------------------------------|
| SPEC.md         | What it does, what it does NOT do, edge cases   |
| contract.json   | Events emitted/consumed, mount options          |
| logic.js        | Pure functions. No DOM. No side effects.        |
| logic.test.js   | Tests for logic.js (node:test)                  |
| index.js        | `export function mount(root, options)` -> `{ destroy }` |

## 3. Data flow (one pattern only)
  state -> render() -> DOM
  DOM event -> new state -> render()
- Keep state in a local variable inside `mount`. No global stores.
- Replace state immutably: `state = { ...state, x }`.

## 4. Communication between features
- Features NEVER import each other.
- Use `emit` / `on` from `core/events.js` only.
- Event names: `<feature-name>:<event>` (e.g. `vehicle-filter:changed`).
- Every emitted and consumed event must be declared in contract.json.

## 5. Allowed imports
- `../../core/*` and files inside the feature's own folder. Nothing else.

## 6. Forbidden
- `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`,
  `eval`, `new Function`. Use `h()` from `core/dom.js` (text is always escaped).
- Adding npm dependencies. Propose them to a human instead.
- Hard-coded colours or spacing. Use CSS variables from `core/tokens.css`.

## 7. Before you finish
Run `npm run check`. All checks must pass.

## 8. Golden example
Copy the shape of `features/vehicle-filter/` when creating a new feature.
