# AI-Native Web Playground

A long showcase page built with plain HTML, CSS and JavaScript.
Zero dependencies. No build step. `npm run check` is the guardrail.

## Run
    python3 -m http.server 8000     # open http://localhost:8000
    npm run check                    # all architecture checks + tests

## Layout
    core/       ~60 lines: h()/s() DOM builders, emit()/on(), design tokens
    domain/     pure shared business logic (no DOM)
    features/   9 self-contained features (SPEC, contract, logic, tests, index)
    checks/     the rules, enforced as code
    app.js      composition root

## Experiments
1. Regenerate: delete a feature's index.js + logic.js, ask an agent to rebuild
   from AGENTS.md + SPEC.md + contract.json + logic.test.js, run the checks.
2. Extend: ask an agent for a new feature (e.g. "csv-export" consuming
   vehicle-filter:changed). It appears in the architecture section automatically.
3. Break: add innerHTML or a cross-feature import, watch the checks fail.
