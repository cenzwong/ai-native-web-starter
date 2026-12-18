# AI-Native Web Starter

Zero dependencies. No build step. The browser is the framework;
`npm run check` is the guardrail.

## Run
    python3 -m http.server 8000     # then open http://localhost:8000
    npm run check                    # structure, contracts, boundaries, tests

## Try the experiment
1. Delete `features/vehicle-list/index.js` and `logic.js`.
2. Ask an AI agent: "Read AGENTS.md and features/vehicle-list/SPEC.md,
   contract.json and logic.test.js. Regenerate the missing files."
3. Run `npm run check`. If it passes, the spec really is the asset.
