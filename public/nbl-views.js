// Shared by the Next.js pages and the static winter venue. No interaction events.
(() => {
  'use strict';
  const origin = 'https://nextbeinglab.org';
  const pages = new Set(['/', '/bookshop', '/work-and-ai', '/editions/winter/venue/index.html']);
  const eligible = () => location.origin === origin && pages.has(location.pathname) &&
    navigator.doNotTrack !== '1' && !navigator.globalPrivacyControl;
  if (!eligible() || window.va || window.vai) return;

  // Vercel attaches the original referrer separately from the URL in beforeSend.
  // Skip detailed external referrers and internal query/fragment-bearing URLs.
  if (document.referrer) {
    const from = new URL(document.referrer);
    if (from.search || from.hash ||
        (from.origin !== origin && from.href !== from.origin + '/')) return;
  }
  // Limit the HTTP Referer on the same-origin beacon as well.
  const policy = document.createElement('meta');
  policy.name = 'referrer';
  policy.content = 'strict-origin';
  document.head.appendChild(policy);

  let last = null;
  function record() {
    if (!eligible()) { last = null; return; }
    const path = location.pathname;
    if (path === last) return;
    last = path;
    window.va('pageview', { path, route: path });
  }

  window.va = (...args) => (window.vaq = window.vaq || []).push(args);
  window.va('beforeSend', event => {
    if (event.type !== 'pageview' || !eligible()) return null;
    const url = new URL(event.url);
    if (url.origin !== origin || url.pathname !== location.pathname) return null;
    return { type: 'pageview', url: origin + url.pathname };
  });
  const script = document.createElement('script');
  script.dataset.disableAutoTrack = '1';
  script.referrerPolicy = 'no-referrer';
  script.src = '/_vercel/insights/script.js';
  script.onload = () => {
    document.addEventListener('nbl:page', record);
    record();
  };
  document.head.appendChild(script);
})();
