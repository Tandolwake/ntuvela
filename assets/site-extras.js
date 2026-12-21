/* NtuVela site extras: our own cookie bar, analytics only after consent, and the accessibility panel.
   No third-party consent tool. Nothing here uses innerHTML. */
(() => {
  'use strict';
  // Google Analytics 4 measurement ID, e.g. 'G-XXXXXXX'. Leave empty until GA is set up: nothing loads.
  const GA_ID = '';
  const CONSENT_KEY = 'nv-consent', A11Y_KEY = 'nv-a11y', CONSENT_VERSION = 1, CONSENT_DAYS = 365;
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

  /* ---------------- Accessibility panel ---------------- */
  const btn = $('#nv-a11y-btn'), panel = $('#nv-a11y');
  const TOGGLES = ['still', 'contrast', 'font', 'links', 'focus', 'spacing'];
  const SIZES = [100, 112.5, 125, 140];
  function prefs() { return Object.assign({ size: 0 }, store.get(A11Y_KEY) || {}); }
  function apply(p) {
    TOGGLES.forEach(k => root.classList.toggle('a11y-' + k, !!p[k]));
    const sz = Math.max(0, Math.min(SIZES.length - 1, p.size | 0));
    root.style.fontSize = sz ? SIZES[sz] + '%' : '';
    root.classList.toggle('a11y-big', sz > 0);
    if (!panel) return;
    TOGGLES.forEach(k => { const t = $('[data-a11y="' + k + '"]', panel); if (t) t.setAttribute('aria-pressed', p[k] ? 'true' : 'false'); });
    $$('[data-size]', panel).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.size === sz)));
  }
  function save(p) {
    const any = TOGGLES.some(k => p[k]) || p.size;
    if (any) store.set(A11Y_KEY, p); else store.del(A11Y_KEY);
    apply(p);
  }
  let lastFocus = null;
  function openPanel() {
    if (!panel) return;
    lastFocus = doc.activeElement;
    panel.hidden = false; btn.setAttribute('aria-expanded', 'true');
    const h = $('h2', panel); if (h) h.focus();
  }
  function closePanel(returnFocus = true) {
    if (!panel || panel.hidden) return;
    panel.hidden = true; btn.setAttribute('aria-expanded', 'false');
    if (returnFocus) (lastFocus && lastFocus.focus ? lastFocus : btn).focus();
  }
  if (btn && panel) {
    apply(prefs());
    btn.addEventListener('click', () => panel.hidden ? openPanel() : closePanel());
    $('[data-a11y-close]', panel).addEventListener('click', () => closePanel());
    TOGGLES.forEach(k => {
      const t = $('[data-a11y="' + k + '"]', panel);
      if (!t) return;
      t.addEventListener('click', () => {
        const p = prefs(); p[k] = !p[k]; save(p);
        say(t.querySelector('b').textContent + (p[k] ? ' on' : ' off'));
        // scripted movement (parallax, pinned scenes) reads this setting when the page loads
        if (k === 'still') { try { sessionStorage.setItem('nv-a11y-reopen', '1'); } catch (e) {} location.reload(); }
      });
    });
    $$('[data-size]', panel).forEach(b => b.addEventListener('click', () => {
      const p = prefs(); p.size = +b.dataset.size; save(p); say('Text size ' + b.getAttribute('aria-label'));
    }));
    $('[data-a11y-reset]', panel).addEventListener('click', () => {
      const still = prefs().still; save({ size: 0 }); say('Settings reset');
      if (still) location.reload();
    });
    doc.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) closePanel(); });
    doc.addEventListener('click', e => { if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) closePanel(false); });
    // keep Tab inside the open panel
    panel.addEventListener('keydown', e => {
      if (e.key !== 'Tab') return;
      const f = $$('button, a[href]', panel).filter(x => !x.disabled && x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (doc.activeElement === first || doc.activeElement === $('h2', panel))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    try { if (sessionStorage.getItem('nv-a11y-reopen')) { sessionStorage.removeItem('nv-a11y-reopen'); openPanel(); } } catch (e) {}
  }
  $$('[data-a11y-open]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openPanel(); }));

  /* polite announcements for screen readers */
  const live = $('#nv-live');
  function say(t) { if (!live) return; live.textContent = ''; setTimeout(() => { live.textContent = t; }, 60); }
})();
