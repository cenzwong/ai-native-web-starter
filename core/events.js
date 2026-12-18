/**
 * The ONLY way features talk to each other.
 * Event names follow `<feature-name>:<event>` and must be declared in contract.json.
 */
export function emit(name, detail) {
  document.dispatchEvent(new CustomEvent(name, { detail }));
}

/** Subscribe to an event. Returns an unsubscribe function. */
export function on(name, handler) {
  const listener = (event) => handler(event.detail);
  document.addEventListener(name, listener);
  return () => document.removeEventListener(name, listener);
}
