export function summaryText({ count, avgMpg }) {
  const noun = count === 1 ? "vehicle" : "vehicles";
  return `${count} ${noun}` + (avgMpg === null ? "" : ` · average ${avgMpg} MPG`);
}
