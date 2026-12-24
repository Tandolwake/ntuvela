// The look shared by the emails guests get, and the call that sends them through Resend.

export const TEAM = 'bookings@ntuvela.com';
export const GUEST_FROM = 'NtuVela Travel and Tours <bookings@ntuvela.com>';

export const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const send = (key, mail) => fetch('https://api.resend.com/emails', {
  method: 'POST',
  headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
  body: JSON.stringify(mail),
});

/** A guest's first name, or '' when it isn't plainly a name. */
export const firstName = v => {
  const first = String(v ?? '').trim().split(/\s+/)[0];
  return /^[\p{L}\p{M}'’-]{1,30}$/u.test(first) ? first : '';
};

// Forest and gold are the exact colours of the picture's edges in the enquiry email, so its prints sit across the two bands.
export const FOREST = '#1F3D31', GOLD = '#C2A667', SAND = '#DCC9AC', IVORY = '#F8F4EB';
export const serif = "font-family:'Playfair Display',Georgia,'Times New Roman',serif", sans = 'font-family:Montserrat,Arial,Helvetica,sans-serif';
const para = t => `<p style="margin:0 0 20px;${sans};font-size:17px;line-height:1.65;color:#262626">${esc(t)}</p>`;

/** The logo at the top of a Forest band, for letters without a picture that already holds it. */
export const logoImage = width => `<img src="cid:logo" width="${width}" alt="NtuVela" style="display:block;width:${width}px;height:auto;border:0;${serif};font-size:24px;color:${IVORY}">`;

/** A picture from public/img/email/, sent along with the letter so it shows without a download. `id` is its name after `cid:`. */
export const picture = (site, file, id) => ({
  path: `${site}/img/email/${file}`, filename: file, content_type: file.endsWith('.png') ? 'image/png' : 'image/jpeg', content_id: id,
});
export const logo = site => picture(site, 'logo-ivory.png', 'logo');

/** The whole email. `top` and `after` are table rows, everything else is plain text. Send `logo` along with it. */
export const letter = ({ title, top, scene = '', paras, after = '', ps }) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><title>${esc(title)}</title>
<style>@media (max-width:480px){.pad{padding-left:24px!important;padding-right:24px!important}.h1{font-size:42px!important}.trip{font-size:30px!important}.scene{font-size:25px!important}.lead{font-size:29px!important}}</style>
<!--[if mso]><style>h1,.trip,.scene,.lead,.brand{font-family:Georgia,serif!important}p,a{font-family:Arial,sans-serif!important}</style><![endif]--></head>
<body style="margin:0;padding:0;background:${IVORY}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${IVORY}" style="background:${IVORY}"><tr><td align="center">
<!--[if mso]><table role="presentation" width="640" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px">
${top}
<tr><td class="pad" bgcolor="#FFFDF9" style="background:#FFFDF9;padding:48px 40px 48px">
${scene}
${paras.map(para).join('\n')}
<p style="margin:32px 0 0;${sans};font-size:17px;line-height:1.6;color:#262626">Warmly,</p>
<p class="scene" style="margin:4px 0 0;${serif};font-style:italic;font-size:30px;line-height:1.3;color:${FOREST}">All of us at NtuVela</p>
</td></tr>
${after}
<tr><td class="pad" bgcolor="${FOREST}" style="background:${FOREST};padding:44px 40px 40px">
${logoImage(170)}
<p style="margin:14px 0 28px;${serif};font-style:italic;font-size:18px;line-height:1.4;color:${SAND}">The human touch in travel</p>
<p style="margin:0;${sans};font-size:14px;line-height:1.9;color:${IVORY}"><a href="mailto:${TEAM}" style="color:${IVORY}">${TEAM}</a><br>WhatsApp <a href="https://wa.me/27736534134" style="color:${IVORY};text-decoration:none">+27 73 653 4134</a><br>Office <a href="tel:+27738364904" style="color:${IVORY};text-decoration:none">+27 73 836 4904</a></p>
</td></tr>
<tr><td class="pad" style="padding:20px 40px 32px"><p style="margin:0;${sans};font-size:13px;line-height:1.5;color:#57534B">${esc(ps)}</p></td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table></body></html>`;
