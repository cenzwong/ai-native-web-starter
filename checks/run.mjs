// The real "framework": rules enforced by code, not by abstractions.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const FEATURES_DIR = "features";
const REQUIRED_FILES = ["SPEC.md", "contract.json", "logic.js", "logic.test.js", "index.js"];
const FORBIDDEN = [/\.innerHTML\b/, /\.outerHTML\b/, /insertAdjacentHTML/, /document\.write/, /\beval\s*\(/, /new\s+Function\s*\(/];
const ALLOWED_IMPORT = /^(\.\/|\.\.\/\.\.\/(core|domain)\/|node:)/;

const errors = [];
const fail = (msg) => errors.push(msg);
const features = readdirSync(FEATURES_DIR, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
const contracts = {};

for (const name of features) {
  const dir = join(FEATURES_DIR, name);

  // 1. Structure
  for (const file of REQUIRED_FILES) {
    if (!existsSync(join(dir, file))) fail(`[structure] ${name}: missing ${file}`);
  }

  // 2. Contract shape
  try {
    const c = JSON.parse(readFileSync(join(dir, "contract.json"), "utf8"));
    if (c.name !== name) fail(`[contract] ${name}: "name" must be "${name}"`);
    for (const ev of Object.keys(c.emits ?? {})) {
      if (!ev.startsWith(`${name}:`)) fail(`[contract] ${name}: emitted event "${ev}" must start with "${name}:"`);
    }
    contracts[name] = c;
  } catch (e) {
    fail(`[contract] ${name}: invalid contract.json (${e.message})`);
  }

  for (const file of readdirSync(dir).filter((f) => f.endsWith(".js"))) {
    const src = readFileSync(join(dir, file), "utf8");

    // 3. Forbidden APIs
    for (const pattern of FORBIDDEN) {
      if (pattern.test(src)) fail(`[forbidden] ${name}/${file}: uses ${pattern}`);
    }

    // 4. Import boundaries
    for (const [, spec] of src.matchAll(/import\s[^"']*["']([^"']+)["']/g)) {
      if (!ALLOWED_IMPORT.test(spec)) fail(`[boundary] ${name}/${file}: import "${spec}" not allowed`);
    }

    // 5. Code matches contract
    const c = contracts[name];
    if (!c) continue;
    for (const [, ev] of src.matchAll(/\bemit\(\s*["']([^"']+)["']/g)) {
      if (!(ev in (c.emits ?? {}))) fail(`[contract] ${name}/${file}: emits undeclared "${ev}"`);
    }
    for (const [, ev] of src.matchAll(/\bon\(\s*["']([^"']+)["']/g)) {
      if (!(c.consumes ?? []).includes(ev)) fail(`[contract] ${name}/${file}: consumes undeclared "${ev}"`);
    }
  }
}

// 6. Every consumed event must be emitted by some feature
const allEmitted = new Set(Object.values(contracts).flatMap((c) => Object.keys(c.emits ?? {})));
for (const c of Object.values(contracts)) {
  for (const ev of c.consumes ?? []) {
    if (!allEmitted.has(ev)) fail(`[contract] ${c.name}: consumes "${ev}" but no feature emits it`);
  }
}

// 7. Every feature is registered in the composition root
const appSrc = readFileSync("app.js", "utf8");
for (const name of features) {
  if (!appSrc.includes(`./features/${name}/index.js`)) fail(`[registry] ${name}: not mounted in app.js`);
}

// 8. domain/ must stay pure (no DOM, no imports outside domain)
for (const file of readdirSync("domain").filter((f) => f.endsWith(".js") && !f.endsWith(".test.js"))) {
  const src = readFileSync(join("domain", file), "utf8");
  if (/\b(document|window)\./.test(src)) fail(`[domain] ${file}: must not touch the DOM`);
  for (const [, spec] of src.matchAll(/import\s[^"']*["']([^"']+)["']/g)) {
    if (!spec.startsWith("./")) fail(`[domain] ${file}: import "${spec}" not allowed`);
  }
}

// 9. No runtime dependencies
const pkg = JSON.parse(readFileSync("package.json", "utf8"));
if (Object.keys(pkg.dependencies ?? {}).length) fail(`[deps] runtime dependencies are not allowed`);

// 10. Tests
const tests = spawnSync(process.execPath, ["--test", "features/**/*.test.js", "domain/**/*.test.js"], { encoding: "utf8" });
if (tests.status !== 0) fail(`[tests] failing:\n${tests.stdout}${tests.stderr}`);

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n` + errors.map((e) => "  " + e).join("\n"));
  process.exit(1);
}
console.log(`✓ ${features.length} features passed: structure, contracts, boundaries, forbidden APIs, registry, domain purity, deps, tests`);
