/* The short question form on Create My Journey (#contact). "Contact us" and "Ask us something else" lead here.
   functions/api/journey.js emails the question to bookings@. */
(() => {
  'use strict';
  const form = document.getElementById('ask-form');
  if (!form) return;
  const button = form.querySelector('[type=submit]'), error = document.getElementById('ask-error'), thanks = document.getElementById('ask-thanks');
  const KEY = form.dataset.recaptcha;
  const good = el => el.value.trim() !== '' && (el.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));

  function check() {
    let first = null;
    form.querySelectorAll('[required]').forEach(el => {
      const ok = good(el);
      el.closest('.field').classList.toggle('invalid', !ok);
      el.setAttribute('aria-invalid', String(!ok));
      if (!ok && !first) first = el;
    });
    if (first) first.focus();
    return !first;
  }
  form.addEventListener('input', e => {
    const f = e.target.closest('.field.invalid');
    if (f && good(e.target)) { f.classList.remove('invalid'); e.target.removeAttribute('aria-invalid'); }
  });

  // Google's spam check loads when someone starts typing. The journey form and the chat may have loaded it already.
  let captcha = null;
  const load = () => captcha = captcha || new Promise((ok, no) => {
    if (window.grecaptcha && window.grecaptcha.execute) { window.grecaptcha.ready(ok); return; }
    const s = document.createElement('script');
    s.src = 'https://www.google.com/recaptcha/api.js?render=' + encodeURIComponent(KEY);
    s.onload = () => window.grecaptcha.ready(ok);
    s.onerror = () => { captcha = null; no(new Error('blocked')); };
    document.head.append(s);
  });
  const token = () => KEY ? Promise.race([
    load().then(() => window.grecaptcha.execute(KEY, { action: 'journey' })),
    new Promise(r => setTimeout(r, 10000, ''))
  ]).catch(() => '') : '';
  if (KEY) form.addEventListener('focusin', () => { load().catch(() => {}); }, { once: true });

  let sending = false;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (sending || !check()) return;
    const label = button.textContent;
    sending = true; error.hidden = true;
    button.setAttribute('aria-disabled', 'true'); button.textContent = 'Sending';
    let sent = false;
    try {
      const v = form.elements;
      const res = await fetch('/api/journey', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'question', name: v.name.value, email: v.email.value, message: v.message.value,
          company_website: v.company_website.value, recaptcha: await token() }) });
      sent = res.ok && (await res.json()).ok === true;
    } catch (err) {}
    sending = false;
    button.removeAttribute('aria-disabled'); button.textContent = label;
    if (!sent) { error.hidden = false; return; }
    form.hidden = true; thanks.hidden = false; thanks.focus();
  });
})();
