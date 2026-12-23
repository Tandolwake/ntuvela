/* NtuVela chat. Shows approved answers from /api/chat and passes everything else to bookings@.
   Nothing here uses innerHTML. The answers live in functions/_chat/answers.json. */
(() => {
  'use strict';
  const TEAM = 'bookings@ntuvela.com', KEY = 'nv-chat', MAX = 400;
  const RECAPTCHA = '6LcvZU4uAAAAAE9JNhcTwjgj2OMaZleHpHLpOBG6'; // public site key, the same as the Create My Journey form
  const doc = document, root = doc.documentElement;
  if (doc.getElementById('nv-chat') || !window.fetch) return;

  const el = (tag, props = {}, ...kids) => {
    const n = doc.createElement(tag);
    Object.entries(props).forEach(([k, v]) => {
      if (k === 'text') n.textContent = v;
      else if (k === 'class') n.className = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (v === true) n.setAttribute(k, '');
      else if (v !== false && v != null) n.setAttribute(k, v);
    });
    n.append(...kids.filter(Boolean));
    return n;
  };
  const store = {
    get() { try { return JSON.parse(sessionStorage.getItem(KEY)) || null; } catch (e) { return null; } },
    set(v) { try { sessionStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} },
    clear() { try { sessionStorage.removeItem(KEY); } catch (e) {} }
  };

  /* chat = the conversation, kept in this tab only so it survives moving between pages */
  const chat = Object.assign({ open: false, turns: [] }, store.get());
  let setup = null, busy = false;
  const save = () => store.set(chat);

  /* ---------------- The window ---------------- */
  const NAME = 'Nosiba'; // from unosiba, an isiXhosa nickname for the secretary bird
  const bird = () => el('span', { class: 'nvch-bird', 'aria-hidden': 'true' }, el('img', { src: 'img/nosiba.webp', alt: '', width: '390', height: '335' }));
  const launch = el('button', { type: 'button', class: 'nvch-launch', 'aria-expanded': 'false', 'aria-controls': 'nv-chat' },
    el('span', { class: 'nvch-say', text: 'Ask me' }), bird());
  const title = el('h2', { id: 'nvch-title', tabindex: '-1', text: NAME });
  const log = el('div', { class: 'nvch-log', role: 'log', 'aria-live': 'polite', 'aria-labelledby': 'nvch-title', tabindex: '0' });
  const input = el('textarea', { id: 'nvch-q', rows: '1', maxlength: String(MAX), placeholder: 'Type your question', autocomplete: 'off', enterkeyhint: 'send' });
  const send = el('button', { type: 'submit', class: 'nvch-send', text: 'Send' });
  const form = el('form', { class: 'nvch-form' },
    el('label', { for: 'nvch-q', class: 'sr-only', text: 'Your question' }), input, send);
  const panel = el('div', { id: 'nv-chat', class: 'nvch', role: 'dialog', 'aria-labelledby': 'nvch-title', hidden: true },
    el('div', { class: 'nvch-head' },
      bird(),
      el('div', { class: 'nvch-who' }, title, el('p', { text: 'Automated answers, with our team by email' })),
      el('button', { type: 'button', class: 'nvch-close', text: 'Close', onclick: () => toggle(false) })),
    log,
    form,
    el('p', { class: 'nvch-note' },
      el('button', { type: 'button', text: 'Contact our team', onclick: () => handover('') }),
      el('a', { href: 'privacy-policy.html', text: 'Privacy policy' })));

  const down = () => { log.scrollTop = log.scrollHeight; };
  const add = node => { log.append(node); down(); return node; };
  const bubble = (from, text) => el('div', { class: 'nvch-msg ' + (from === 'visitor' ? 'is-you' : 'is-us') },
    el('span', { class: 'sr-only', text: from === 'visitor' ? 'You: ' : 'NtuVela: ' }), el('p', { text }));

  function draw(turn) {
    const m = bubble(turn.from, turn.text);
    // only links to our own pages
    if (turn.link && /^[a-z0-9-]+\.html$/.test(turn.link.href)) m.append(el('a', { class: 'nvch-link', href: turn.link.href, text: turn.link.label }));
    if (turn.offerTeam) m.append(el('button', { type: 'button', class: 'nvch-link', text: 'Contact our team', onclick: () => handover('') }));
    return add(m);
  }
  function say(turn) { chat.turns.push(turn); chat.turns = chat.turns.slice(-60); save(); return draw(turn); }

  function chips() {
    if (!setup || chat.turns.some(t => t.from === 'visitor')) return;
    const box = el('div', { class: 'nvch-chips' });
    setup.suggestions.forEach(q => box.append(el('button', { type: 'button', text: q, onclick: () => question(q) })));
    add(box);
  }

  /* ---------------- Asking ---------------- */
  async function question(text) {
    text = text.trim();
    if (!text || busy) return;
    busy = true; send.disabled = true;
    log.querySelectorAll('.nvch-chips').forEach(n => n.remove());
    const history = chat.turns.slice(-4).map(t => ({ from: t.from, text: t.text }));
    say({ from: 'visitor', text });
    const wait = add(el('div', { class: 'nvch-wait' }, el('span', { class: 'sr-only', text: 'Looking for an answer' }), el('i'), el('i'), el('i')));
    let r = null;
    try {
      const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text, history }) });
      if (res.ok) r = await res.json();
    } catch (e) {}
    wait.remove();
    busy = false; send.disabled = false;
    if (r && r.kind === 'answer') say({ from: 'assistant', text: r.text, link: r.link, offerTeam: r.offerTeam });
    else handover(r ? r.text : "I can't look that up right now. Our team can answer it by email.");
  }

  /* ---------------- Passing the chat to the team ---------------- */
  const transcript = () => chat.turns.filter(t => t.text).map(t => ({ from: t.from, text: t.text }));

  function mailLink() {
    const asked = chat.turns.filter(t => t.from === 'visitor').map(t => t.text).slice(-6).join('\n\n').slice(0, 1200);
    return 'mailto:' + TEAM + '?subject=' + encodeURIComponent('A question from the website') + '&body=' + encodeURIComponent(('Hello NtuVela,\n\n' + asked + '\n').replace(/\n/g, '\r\n'));
  }
  /* The visitor sends it themselves from their own email, so we never claim it was sent. */
  function byEmail(intro) {
    return el('div', { class: 'nvch-card' },
      el('p', { text: intro }),
      el('a', { class: 'nvch-btn', href: mailLink(), text: 'Write the email' }),
      el('p', { class: 'nvch-small', text: 'Or write to ' + TEAM + '. Nothing is sent until you send it.' }));
  }

  /* Google's spam check loads only when someone starts filling in the hand-over form */
  let captcha = null;
  const loadCaptcha = () => captcha = captcha || new Promise((ok, no) => {
    root.classList.add('nvch-badge');
    if (window.grecaptcha && window.grecaptcha.execute) { window.grecaptcha.ready(ok); return; }
    const s = el('script', { src: 'https://www.google.com/recaptcha/api.js?render=' + RECAPTCHA });
    s.onload = () => window.grecaptcha.ready(ok);
    s.onerror = () => { captcha = null; no(new Error('blocked')); };
    doc.head.append(s);
  });
  const token = () => Promise.race([
    loadCaptcha().then(() => window.grecaptcha.execute(RECAPTCHA, { action: 'chat' })),
    new Promise(r => setTimeout(r, 10000, ''))
  ]).catch(() => '');

  function handover(text) {
    log.querySelectorAll('.nvch-card').forEach(n => n.remove());
    if (text) say({ from: 'assistant', text });
    if (!setup || !setup.canSend || !chat.turns.some(t => t.from === 'visitor')) {
      const asked = chat.turns.some(t => t.from === 'visitor');
      add(byEmail(asked ? 'Your question will be in the email, ready for you to send.' : 'Write to our team by email.'));
      return;
    }
    const name = el('input', { id: 'nvch-name', type: 'text', autocomplete: 'name', maxlength: '80', required: true });
    const email = el('input', { id: 'nvch-email', type: 'email', autocomplete: 'email', maxlength: '254', required: true });
    const trap = el('input', { type: 'text', name: 'website', tabindex: '-1', autocomplete: 'off', class: 'nvch-trap', 'aria-hidden': 'true' });
    const go = el('button', { type: 'submit', class: 'nvch-btn', text: 'Send this chat' });
    const out = (href, text) => el('a', { href, target: '_blank', rel: 'noopener', text });
    const card = el('form', { class: 'nvch-card' },
      el('p', { text: 'We\'ll email this chat to our team, and they\'ll reply to you by email.' }),
      el('label', { for: 'nvch-name', text: 'Your name' }), name,
      el('label', { for: 'nvch-email', text: 'Your email' }), email, trap, go,
      el('p', { class: 'nvch-small' }, 'Protected by reCAPTCHA. Google\'s ', out('https://policies.google.com/privacy', 'privacy policy'), ' and ', out('https://policies.google.com/terms', 'terms'), ' apply.'));
    card.addEventListener('focusin', () => { loadCaptcha().catch(() => {}); }, { once: true });
    card.addEventListener('submit', async e => {
      e.preventDefault();
      if (go.disabled) return;
      go.disabled = true; go.textContent = 'Sending';
      let sent = false;
      try {
        const res = await fetch('/api/handover', { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: name.value, email: email.value, website: trap.value, recaptcha: await token(), transcript: transcript() }) });
        sent = res.ok && (await res.json()).sent === true;
      } catch (err) {}
      card.remove();
      if (sent) say({ from: 'assistant', text: 'Sent. Our team will reply to ' + email.value.trim() + '.' });
      else add(byEmail("That didn't send. Please email us instead; your question will be in the message."));
      input.focus();
    });
    add(card);
  }

  /* ---------------- Opening and closing ---------------- */
  async function load() {
    if (setup) return;
    try {
      const res = await fetch('/api/chat');
      if (res.ok) setup = await res.json();
    } catch (e) {}
  }
  let drawn = false;
  async function toggle(open, focus = true) {
    chat.open = open; save();
    panel.hidden = !open;
    root.classList.toggle('nvch-open', open);
    launch.setAttribute('aria-expanded', String(open));
    if (!open) { if (focus) launch.focus(); return; }
    if (focus) (matchMedia('(hover:hover)').matches ? input : title).focus();
    if (drawn) { down(); return; }
    drawn = true;
    await load();
    if (chat.turns.length) chat.turns.forEach(draw);
    else if (setup) say({ from: 'assistant', text: setup.greeting });
    else { handover("I can't answer questions right now. Our team can help by email."); return; }
    chips();
  }

  launch.addEventListener('click', () => toggle(panel.hidden));
  // anything on a page marked data-chat-open opens the chat too (the FAQ intro uses it)
  doc.querySelectorAll('[data-chat-open]').forEach(n => n.addEventListener('click', () => toggle(true)));
  form.addEventListener('submit', e => { e.preventDefault(); const q = input.value; if (!q.trim() || busy) return; input.value = ''; grow(); question(q); });
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
  const grow = () => {
    input.style.height = 'auto';
    const need = input.scrollHeight + 2; // 2px of border
    input.style.height = Math.min(need, 120) + 'px';
    input.style.overflowY = need > 120 ? 'auto' : 'hidden';
  };
  input.addEventListener('input', grow);
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); toggle(false); } });

  doc.body.append(launch, panel);
  // on phones and tablets the bubble shows once, after the first real scroll (see chat.css)
  const speak = () => { if (window.scrollY < window.innerHeight * .6) return; root.classList.add('nvch-spoke'); removeEventListener('scroll', speak); };
  if (!doc.querySelector('[data-recaptcha]')) addEventListener('scroll', speak, { passive: true }); // not over the forms
  // the form page shows Google's reCAPTCHA badge in the same corner
  if (doc.querySelector('.captcha, .grecaptcha-badge, [data-recaptcha]')) root.classList.add('nvch-badge');
  // still open after moving to another page, except on phones where it would cover the page
  if (chat.open) { if (matchMedia('(min-width:700px)').matches) toggle(true, false); else { chat.open = false; save(); } }
})();
