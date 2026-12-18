export function nextIndex(current, key, count) {
  if (count <= 0) return -1;
  switch (key) {
    case "ArrowRight": return (current + 1) % count;
    case "ArrowLeft": return (current - 1 + count) % count;
    case "Home": return 0;
    case "End": return count - 1;
    default: return current;
  }
}
