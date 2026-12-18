export function buildEventGraph(contracts) {
  const emitters = new Map();
  for (const c of contracts) for (const ev of Object.keys(c.emits ?? {})) emitters.set(ev, c.name);
  const consumed = new Set(), edges = [], orphans = [];
  for (const c of contracts) {
    for (const ev of c.consumes ?? []) {
      consumed.add(ev);
      const from = emitters.get(ev);
      if (!from) orphans.push({ consumer: c.name, event: ev });
      else if (from !== c.name) edges.push({ from, to: c.name, event: ev });
    }
  }
  const unused = [...emitters.keys()].filter((ev) => !consumed.has(ev));
  return { edges, orphans, unused };
}
