import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';
import { countView } from '../../lib/views';

// Instant page-view total for the footer, from /api/views.php (public/api/views.php on the Hostinger server).
// The page load itself was already counted in src/main.jsx; this only shows the result, refreshes included.
// GoatCounter (index.html) still records the detailed visitor statistics for the dashboard. If the counter
// cannot be reached (for example on the Vite dev server, which does not run PHP), nothing is shown.
const format = (n) => new Intl.NumberFormat('en-IN').format(n);

export default function ViewCounter() {
  const [count, setCount] = useState(null);
  useEffect(() => {
    let live = true;
    countView().then((n) => { if (live) setCount(n); });
    return () => { live = false; };
  }, []);
  if (count === null) return null;
  return (
    <p className="footer-views">
      <Eye size={13} strokeWidth={2.2} aria-hidden="true" /> {format(count)} website views
    </p>
  );
}
