// Counts this page load once, as soon as the app starts (src/main.jsx), and keeps the new total for the footer
// (ViewCounter.jsx). Counting here rather than in the footer means a visit is counted even on pages whose footer
// only appears after scrolling (the Plants catalogue). Resolves to null if the counter cannot be reached.
let pending = null;
export function countView() {
  if (!pending) {
    pending = fetch('/api/views.php', { method: 'POST', cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => (Number.isFinite(d?.count) ? d.count : null))
      .catch(() => null);
  }
  return pending;
}
