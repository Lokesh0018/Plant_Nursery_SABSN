// Google Analytics 4, off until the owner supplies a real Measurement ID. Set VITE_GA4_ID (e.g. in .env.production,
// see .env.example) and rebuild; with no ID nothing is loaded, sent or stored.
//
// Lead events, from one delegated listener (no per-component wiring):
//   phone_click      a tel: link            whatsapp_click   a wa.me link
//   directions_click a Google Maps link     email_click      a mailto: link
//   enquiry_submit   any form submitted on the site (the enquiry forms open WhatsApp or email)
// Mark phone_click, whatsapp_click and enquiry_submit as key events in GA4 to count enquiries.
const ID = import.meta.env.VITE_GA4_ID;

function linkEvent(href) {
  if (href.startsWith('tel:')) return 'phone_click';
  if (href.startsWith('mailto:')) return 'email_click';
  if (/^https:\/\/(api\.)?wa\.me\//.test(href)) return 'whatsapp_click';
  if (/^https:\/\/(www\.)?google\.[a-z.]+\/maps|^https:\/\/maps\.google\./.test(href)) return 'directions_click';
  return null;
}

export function initAnalytics() {
  if (!ID || !/^G-[A-Z0-9]+$/.test(ID)) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); }; // eslint-disable-line prefer-rest-params
  window.gtag('js', new Date());
  window.gtag('config', ID);
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
  document.head.appendChild(s);

  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    const name = linkEvent(a.getAttribute('href'));
    if (name) window.gtag('event', name, { link_url: a.href, page_path: location.pathname });
  }, { capture: true });
  document.addEventListener('submit', (e) => {
    window.gtag('event', 'enquiry_submit', { form_id: e.target.id || e.target.className || 'form', page_path: location.pathname });
  }, { capture: true });
}
