// api/contact.js
//
// Receives the website's contact forms and delivers each lead. There is no
// database: leads are delivered by email and/or forwarded to another system.
// Set at least ONE of these in Vercel (Settings → Environment Variables):
//
//   MS_TENANT_ID +         Email through Microsoft 365 (Microsoft Graph). An
//   MS_CLIENT_ID +         app registered in Microsoft Entra with the
//   MS_CLIENT_SECRET       application permission Mail.Send (admin consent
//                          granted). Leads are sent from and to
//                          sales@ati-businessessentials.com; set MS_SENDER
//                          or LEAD_NOTIFY_EMAIL (comma-separate several) to
//                          change that. See SETUP.md, Step 4.
//   RESEND_API_KEY +       Email through Resend (resend.com, free up to 3,000
//   LEAD_NOTIFY_EMAIL      emails a month), sent to LEAD_NOTIFY_EMAIL
//                          (comma-separate several). Until you verify your
//                          domain in Resend, LEAD_NOTIFY_EMAIL must be the
//                          email you signed up to Resend with. After verifying,
//                          set LEAD_FROM_EMAIL (e.g. Website <web@your-domain>).
//   LEAD_WEBHOOK_URL       Also POSTs every lead as JSON to this address
//                          (Leads Plus intake, Zapier, Make, etc.).
//   LEAD_WEBHOOK_SECRET    Optional. Sent as the X-Webhook-Secret header so
//                          the receiving system can check the lead is real.
//
// After a lead is delivered, visitors go to /thank-you-form (Google Ads can
// count that page as a conversion). Without JavaScript, a plain form post is
// redirected there too.

// Leads go to the sales inbox, sent from that same Microsoft 365 mailbox,
// unless LEAD_NOTIFY_EMAIL / MS_SENDER are set in Vercel.
const SALES_INBOX = 'sales@ati-businessessentials.com';
const SENDER = () => process.env.MS_SENDER || SALES_INBOX;

const clip = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function parseBody(req) {
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = Object.fromEntries(new URLSearchParams(body)); }
  }
  return body && typeof body === 'object' ? body : {};
}

function reply(req, res, status, payload) {
  const wantsJson = String(req.headers['content-type'] || '').includes('application/json');
  if (wantsJson) return res.status(status).json(payload);
  const ok = status < 300;
  if (ok) {
    res.statusCode = 303;
    res.setHeader('Location', '/thank-you-form');
    return res.end();
  }
  res.status(status).setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${ok ? 'Thank you' : 'Message not sent'} | ATI Business Essentials</title><link rel="stylesheet" href="/assets/site.css"></head><body><main class="section"><div class="wrap" style="max-width:640px;text-align:center"><h1>${ok ? 'Thanks, we got it.' : 'Your message did not send'}</h1><p>${esc(ok ? 'A member of our team will reach out shortly, usually within one business day.' : payload.error)}</p><p><a class="btn btn-primary" href="/">Back to the home page</a></p></div></main></body></html>`);
}

// Microsoft 365: get an app token, then send from the MS_SENDER mailbox.
// Resolves to a fetch-like { ok, status } so it counts like the others.
async function sendWithMicrosoft({ subject, html, recipients, replyTo }) {
  const tokenRes = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(process.env.MS_TENANT_ID)}/oauth2/v2.0/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: process.env.MS_CLIENT_ID,
      client_secret: process.env.MS_CLIENT_SECRET,
      scope: 'https://graph.microsoft.com/.default',
      grant_type: 'client_credentials',
    }),
  });
  const token = await tokenRes.json().catch(() => ({}));
  if (!tokenRes.ok || !token.access_token) {
    console.error('Microsoft 365 sign-in failed', tokenRes.status, token.error, token.error_description);
    return { ok: false, status: tokenRes.status };
  }
  const sendRes = await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(SENDER())}/sendMail`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token.access_token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: {
        subject,
        body: { contentType: 'HTML', content: html },
        toRecipients: recipients.map((address) => ({ emailAddress: { address } })),
        replyTo: [{ emailAddress: { address: replyTo.email, name: replyTo.name } }],
      },
      saveToSentItems: false,
    }),
  });
  if (!sendRes.ok) console.error('Microsoft 365 send failed', sendRes.status, (await sendRes.text().catch(() => '')).slice(0, 300));
  return { ok: sendRes.ok, status: sendRes.status };
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const body = parseBody(req);

  // Hidden "company_website" field: people never see it, bots fill it in.
  if (clip(body.company_website, 200)) return reply(req, res, 200, { ok: true });

  const lead = {
    name: clip(body.name, 200),
    email: clip(body.email, 320),
    phone: clip(body.phone, 50),
    service: clip(body.service, 120),
    message: clip(body.message, 5000),
    page: clip(body.page, 500) || clip(req.headers.referer, 500),
    gclid: clip(body.gclid, 500) || clip(body.gbraid, 500) || clip(body.wbraid, 500),
    utm_source: clip(body.utm_source, 200), utm_medium: clip(body.utm_medium, 200), utm_campaign: clip(body.utm_campaign, 200),
    utm_term: clip(body.utm_term, 200), utm_content: clip(body.utm_content, 200),
    referrer: clip(body.referrer, 500), landing: clip(body.landing, 500),
  };
  if (!lead.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return reply(req, res, 400, { error: 'Please enter your name and a valid email address.' });
  }

  const labels = { name: 'Name', email: 'Email', phone: 'Phone', service: 'Service', message: 'Message', page: 'Page', gclid: 'Google Ads click ID', utm_source: 'UTM source', utm_medium: 'UTM medium', utm_campaign: 'UTM campaign', utm_term: 'UTM term', utm_content: 'UTM content', referrer: 'Referrer', landing: 'Landing page' };
  const rows = Object.keys(labels).filter((k) => lead[k]);
  const subject = `New website lead: ${lead.name}${lead.service ? ` (${lead.service})` : ''}`;
  const tasks = [];

  const html = rows.map((k) => `<p><strong>${labels[k]}:</strong> ${esc(lead[k]).replace(/\n/g, '<br>')}</p>`).join('');
  const recipients = String(process.env.LEAD_NOTIFY_EMAIL || SALES_INBOX).split(',').map((s) => s.trim()).filter(Boolean);

  if (process.env.MS_TENANT_ID && process.env.MS_CLIENT_ID && process.env.MS_CLIENT_SECRET && recipients.length) {
    tasks.push(sendWithMicrosoft({ subject, html, recipients, replyTo: lead }));
  }
  if (process.env.RESEND_API_KEY && recipients.length) {
    tasks.push(fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL || 'ATI Website <onboarding@resend.dev>',
        to: recipients,
        reply_to: lead.email,
        subject,
        html,
      }),
    }));
  }
  if (process.env.LEAD_WEBHOOK_URL) {
    const headers = { 'Content-Type': 'application/json' };
    if (process.env.LEAD_WEBHOOK_SECRET) headers['X-Webhook-Secret'] = process.env.LEAD_WEBHOOK_SECRET;
    tasks.push(fetch(process.env.LEAD_WEBHOOK_URL, { method: 'POST', headers, body: JSON.stringify({ ...lead, source: 'ati-businessessentials.com', submitted_at: new Date().toISOString() }) }));
  }

  if (!tasks.length) {
    console.error('Contact form: no delivery method set (Microsoft 365, Resend, or LEAD_WEBHOOK_URL). See SETUP.md, Step 4.');
    return reply(req, res, 503, { error: 'We could not send your message right now. Please call (800) 360-6115.' });
  }
  const results = await Promise.allSettled(tasks);
  const delivered = results.some((r) => r.status === 'fulfilled' && r.value.ok);
  results.forEach((r) => { if (r.status === 'rejected' || !r.value.ok) console.error('Lead delivery failed', r.status === 'rejected' ? r.reason : r.value.status); });
  if (!delivered) return reply(req, res, 502, { error: 'We could not send your message right now. Please call (800) 360-6115.' });
  return reply(req, res, 200, { ok: true });
};
