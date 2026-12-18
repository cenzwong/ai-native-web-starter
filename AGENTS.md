# AGENTS.md — Rules for AI agents working in this repo

No framework. No runtime dependencies. No build step.
The browser platform (HTML, CSS, DOM, ES modules) is the framework.
Rules are enforced by `npm run check`. If the check fails, your change is not done.

## 1. Source of truth
- `SPEC.md` + `contract.json` + `logic.test.js` define a feature.
- `index.js` and `logic.js` are disposable. Rewrite freely as long as checks pass.
- To change behaviour: update SPEC.md and tests FIRST, then the code.

## 2. Layers
| Folder      | Contains                                  | May import          |
|-------------|-------------------------------------------|---------------------|
| core/       | DOM helpers, event bus, design tokens     | nothing             |
| domain/     | Pure business logic shared by features    | nothing (no DOM)    |
| features/   | Self-contained UI + behaviour             | core/, domain/, own folder |
| app.js      | Composition root: mounts features         | features/           |

## 3. Feature structure (required)
| File          | Purpose                                              |
|---------------|------------------------------------------------------|
| SPEC.md       | What it does, what it does NOT do, edge cases        |
| contract.json | Events emitted/consumed, mount options               |
| logic.js      | Pure functions. No DOM. No side effects.             |
| logic.test.js | Tests for logic.js (node:test)                       |
| index.js      | `export function mount(root, options)` -> `{ destroy }` |

## 4. Data flow (one pattern only)
  state -> render() -> DOM;  DOM event -> new state -> render()
- Local state inside `mount`. No global stores. Replace immutably.

## 5. Communication
- Features NEVER import each other. Use `emit` / `on` from `core/events.js`.
- Event names: `<feature-name>:<event>`. Declare every emitted/consumed event in contract.json.
- If two features need the same logic, move it to `domain/` with tests.

## 6. Forbidden
- `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, `new Function`.
  Use `h()` / `s()` from `core/dom.js`.
- npm dependencies. Propose them to a human instead.
- Hard-coded colours. Use CSS variables from `core/tokens.css`.

## 7. Accessibility baseline
- Interactive things are native `<button>`, `<input>`, `<select>`, `<dialog>`.
- Every input has a visible `<label>`. Dynamic results use `aria-live="polite"`.

## 8. New feature checklist
1. Copy the shape of `features/vehicle-filter/` (golden example).
2. Write SPEC.md, contract.json, logic.test.js first.
3. Implement, register in `app.js`, run `npm run check`.
