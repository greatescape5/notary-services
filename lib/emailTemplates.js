import { SITE } from './site';

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const C = {
  ink: '#2E2A24',
  ink2: '#241f1a',
  gold: '#C0894B',
  sand: '#EDE7DB',
  card: '#FBF8F2',
  line: '#e6ddcd',
  slate: '#5c554b',
  muted: '#8a8073',
};

const FONT_SERIF = "Georgia,'Times New Roman',serif";
const FONT_SANS = "Arial,Helvetica,sans-serif";

// Outer shell shared by both emails (table-based + inline styles for email clients).
function shell(innerHtml, preheader = '') {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:${C.sand};">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.sand};">
    <tr><td align="center" style="padding:28px 12px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:600px;background:${C.card};border:1px solid ${C.line};border-radius:12px;overflow:hidden;">
        <tr><td style="background:${C.ink};padding:22px 28px;">
          <div style="font-family:${FONT_SERIF};font-size:21px;font-weight:bold;color:#ffffff;">${esc(SITE.name)}</div>
          <div style="font-family:${FONT_SANS};font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${C.gold};margin-top:5px;">Mobile Notary &middot; ${esc(SITE.city)}</div>
        </td></tr>
        <tr><td style="padding:28px;font-family:${FONT_SANS};font-size:14px;line-height:1.6;color:${C.ink};">${innerHtml}</td></tr>
        <tr><td style="background:${C.ink2};padding:16px 28px;font-family:${FONT_SANS};font-size:11px;line-height:1.6;color:rgba(255,255,255,0.6);">
          ${esc(SITE.name)} &middot; ${esc(SITE.city)}, ${esc(SITE.state)}<br>
          A notary public is not an attorney and cannot give legal advice.
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

function row(label, value) {
  const v = value && String(value).trim() ? esc(value) : '&mdash;';
  return `<tr>
    <td style="padding:7px 0;border-bottom:1px solid ${C.line};font-family:${FONT_SANS};font-size:13px;color:${C.muted};width:150px;vertical-align:top;">${esc(label)}</td>
    <td style="padding:7px 0;border-bottom:1px solid ${C.line};font-family:${FONT_SANS};font-size:14px;color:${C.ink};">${v}</td>
  </tr>`;
}

function stamp() {
  try {
    return new Date().toLocaleString('en-US', {
      timeZone: 'America/Los_Angeles',
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return new Date().toUTCString();
  }
}

// Owner alert — the detailed lead.
export function ownerEmailHtml(lead) {
  const inner = `
    <h1 style="margin:0 0 4px;font-family:${FONT_SERIF};font-size:22px;color:${C.ink};">New notary lead</h1>
    <p style="margin:0 0 20px;font-family:${FONT_SANS};font-size:13px;color:${C.muted};">Submitted ${esc(stamp())}</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
      ${row('Name', lead.name)}
      ${row('Phone', lead.phone)}
      ${row('Email', lead.email)}
      ${row('Service', lead.service)}
      ${row('Preferred contact', lead.preferred_contact)}
      ${row('Location / ZIP', lead.location)}
      ${row('Preferred time', lead.preferred_time)}
    </table>
    <div style="margin-top:20px;padding:16px 18px;background:#ffffff;border:1px solid ${C.line};border-left:3px solid ${C.gold};border-radius:8px;">
      <div style="font-family:${FONT_SANS};font-size:12px;font-weight:bold;color:${C.muted};text-transform:uppercase;letter-spacing:.04em;margin-bottom:6px;">Details</div>
      <div style="font-family:${FONT_SANS};font-size:14px;color:${C.ink};">${lead.message ? esc(lead.message) : '&mdash;'}</div>
    </div>
    <p style="margin-top:18px;font-family:${FONT_SANS};font-size:13px;color:${C.slate};">Reply to this email to reach ${esc(lead.name)} directly.</p>`;
  return shell(inner, `New lead from ${lead.name} — ${lead.service || 'general'}`);
}

// Customer confirmation — friendly recap.
export function clientEmailHtml(lead) {
  const contact = lead.preferred_contact && lead.preferred_contact.trim()
    ? ` (${esc(lead.preferred_contact)})`
    : '';
  const inner = `
    <h1 style="margin:0 0 12px;font-family:${FONT_SERIF};font-size:22px;color:${C.ink};">Thanks, ${esc(lead.name)}!</h1>
    <p style="margin:0 0 16px;font-family:${FONT_SANS};font-size:15px;color:${C.ink};">
      We received your request and will get back to you shortly using your preferred contact method${contact}.
    </p>
    <div style="font-family:${FONT_SANS};font-size:12px;font-weight:bold;color:${C.muted};text-transform:uppercase;letter-spacing:.04em;margin:0 0 8px;">Your request</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
      ${row('Service', lead.service)}
      ${row('Preferred time', lead.preferred_time)}
      ${row('Location / ZIP', lead.location)}
    </table>
    <p style="margin:22px 0 0;font-family:${FONT_SANS};font-size:14px;color:${C.slate};">
      — ${esc(SITE.name)}, ${esc(SITE.city)} ${esc(SITE.state)}
    </p>`;
  return shell(inner, `We got your request — ${SITE.name}`);
}
