/* NtuVela site extras: our own cookie bar and analytics only after consent.
   No third-party consent tool. Nothing here uses innerHTML. */
(() => {
  'use strict';
  // Google Analytics 4 measurement ID, e.g. 'G-XXXXXXX'. Leave empty until GA is set up: nothing loads.
  const GA_ID = '';
  const CONSENT_KEY = 'nv-consent', CONSENT_VERSION = 1, CONSENT_DAYS = 365;
  const doc = document, root = doc.documentElement;
  const $ = (s, c = doc) => c.querySelector(s), $$ = (s, c = doc) => [...c.querySelectorAll(s)];
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  /* ---------------- Analytics, only after "Accept" ---------------- */
  let gaLoaded = false;
  function loadGA() {
    if (!GA_ID || gaLoaded || !/^G-[A-Z0-9]{4,12}$/.test(GA_ID)) return;
    gaLoaded = true;
    window['ga-disable-' + GA_ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const s = doc.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    doc.head.appendChild(s);
  }
  function stopGA() {
    if (GA_ID) window['ga-disable-' + GA_ID] = true;
    if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' });
    // remove Google Analytics cookies from this domain and its parent
    const host = location.hostname, parts = host.split('.');
    const domains = ['', host, '.' + host];
    if (parts.length > 2) domains.push('.' + parts.slice(-2).join('.'));
    doc.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => /^_ga(_|$)|^_gid$|^_gat/.test(n)).forEach(n => {
      domains.forEach(d => { doc.cookie = n + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '') + '; SameSite=Lax'; });
    });
  }

  /* ---------------- Cookie bar ---------------- */
  const bar = $('#nv-consent');
  function consent() {
    const c = store.get(CONSENT_KEY);
    if (!c || c.v !== CONSENT_VERSION || (Date.now() - c.t) > CONSENT_DAYS * 864e5) return null;
    return c.analytics === true ? 'yes' : 'no';
  }
  function setBarSpace() {
    root.style.setProperty('--consent-h', bar && !bar.hidden ? bar.offsetHeight + 'px' : '0px');
  }
  function showBar(focus) {
    if (!bar) return;
    bar.hidden = false; root.classList.add('consent-open'); setBarSpace();
    if (focus) { const b = $('button', bar); if (b) b.focus(); }
  }
  function hideBar() {
    if (!bar) return;
    bar.hidden = true; root.classList.remove('consent-open'); setBarSpace();
  }
  function choose(yes) {
    store.set(CONSENT_KEY, { v: CONSENT_VERSION, analytics: yes, t: Date.now() });
    hideBar();
    if (yes) loadGA(); else stopGA();
    say(yes ? 'Analytics turned on. Thank you.' : 'Analytics stay off.');
  }
  if (bar) {
    $('[data-consent="accept"]', bar).addEventListener('click', () => choose(true));
    $('[data-consent="decline"]', bar).addEventListener('click', () => choose(false));
    window.addEventListener('resize', setBarSpace, { passive: true });
    const c = consent();
    if (c === 'yes') loadGA(); else if (c === null) showBar(false);
  }
  $$('[data-consent-open]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); showBar(true); }));

  /* polite announcements for screen readers */
  const live = $('#nv-live');
  function say(t) { if (!live) return; live.textContent = ''; setTimeout(() => { live.textContent = t; }, 60); }
})();
