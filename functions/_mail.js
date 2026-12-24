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

/** The whole email. `glad` and `rows` are HTML, everything else is plain text. */
export const letter = ({ title, hello, glad, rows = '', scene = '', paras, ps }) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><title>${esc(title)}</title>
<style>@media (max-width:480px){.pad{padding-left:24px!important;padding-right:24px!important}.h1{font-size:42px!important}.trip{font-size:30px!important}.scene{font-size:25px!important}}</style>
<!--[if mso]><style>h1,.trip,.scene,.brand{font-family:Georgia,serif!important}p,a{font-family:Arial,sans-serif!important}</style><![endif]--></head>
<body style="margin:0;padding:0;background:${IVORY}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${IVORY}" style="background:${IVORY}"><tr><td align="center">
<!--[if mso]><table role="presentation" width="640" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px">
<tr><td class="pad" bgcolor="${FOREST}" style="background:${FOREST};padding:32px 40px 24px">
<p class="brand" style="margin:0 0 40px;${serif};font-size:24px;line-height:1.2;color:${IVORY}">NtuVela</p>
<h1 class="h1" style="margin:0;${serif};font-weight:normal;font-size:60px;line-height:1.08;color:${IVORY}">${esc(hello)}<br><em style="color:${SAND}">${glad}</em></h1>
</td></tr>
${rows ? `${rows}
` : ''}<tr><td class="pad" bgcolor="#FFFDF9" style="background:#FFFDF9;padding:48px 40px 32px">
${scene ? `<p class="scene" style="margin:0 0 32px;${serif};font-style:italic;font-size:30px;line-height:1.35;color:${FOREST}">${esc(scene)}</p>` : ''}
${paras.map(para).join('\n')}
</td></tr>
<tr><td class="pad" bgcolor="${FOREST}" style="background:${FOREST};padding:40px">
<p style="margin:0;${sans};font-size:17px;line-height:1.6;color:${IVORY}">Warmly,</p>
<p class="scene" style="margin:4px 0 28px;${serif};font-style:italic;font-size:34px;line-height:1.3;color:${SAND}">All of us at NtuVela</p>
<p style="margin:0;${sans};font-size:14px;line-height:1.7;color:${IVORY}">NtuVela Travel and Tours<br>The human touch in travel<br><a href="mailto:${TEAM}" style="color:${IVORY}">${TEAM}</a></p>
</td></tr>
<tr><td class="pad" style="padding:20px 40px 32px"><p style="margin:0;${sans};font-size:13px;line-height:1.5;color:#57534B">${esc(ps)}</p></td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table></body></html>`;
