// The production build supplies the finite set. An unbuilt copy sends nothing.
(() => {
  'use strict';
  const origin = 'https://nextbeinglab.org';
  const pages = new Set(/* PUBLIC_ROUTES */[]/* END_PUBLIC_ROUTES */);
  if (location.origin !== origin || window.top !== window || window.va || window.vai) return;
  function allowed() {
    if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return false;
    // Do not let a pre-existing SDK attribution record accompany anonymous views.
    try { if (localStorage.getItem('__va_attribution')) return false; }
    catch { return false; }
    return true;
  }
  if (!allowed()) return;
  // The SDK can attach document.referrer independently of beforeSend.
  if (document.referrer) {
    try {
      const from = new URL(document.referrer);
      if (!['http:', 'https:'].includes(from.protocol) || from.username || from.password ||
          from.search || from.hash ||
          (from.origin !== origin && from.href !== from.origin + '/')) return;
    } catch { return; }
  }

  let last = null, requested = false, ready = false;
  const eligible = () => pages.has(location.pathname) && allowed();
  function record() {
    if (!eligible()) { last = null; return; }
    if (!requested) {
      requested = true;
      const policy = document.createElement('meta');
      policy.name = 'referrer';
      policy.content = 'strict-origin';
      document.head.appendChild(policy);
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
      script.onload = () => { ready = true; record(); };
      document.head.appendChild(script);
      return;
    }
    if (!ready || location.pathname === last) return;
    last = location.pathname;
    window.va('pageview', {path:last, route:last});
  }
  document.addEventListener('nbl:page',record);
  record();
})();
