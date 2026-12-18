/* Sends the website enquiry form by email through Resend (resend.com).
   Add these in Vercel, Settings, Environment Variables, then redeploy:
     RESEND_API_KEY   key from Resend
     ENQUIRY_TO       inbox that receives enquiries
     ENQUIRY_FROM     sender on a domain verified in Resend, such as website@mantraoperations.com
   Until they are set, the form shows visitors a ready made email instead. */
const LIMIT = {Name: 120, Company: 160, Email: 200, Phone: 60, Service: 120, Details: 5000};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).setHeader('Allow', 'POST').json({error: 'POST only'});
  const origin = req.headers.origin;
  if (origin) { let h; try { h = new URL(origin).host; } catch {} if (h !== req.headers.host) return res.status(403).json({error: 'Wrong origin'}); }
  const b = req.body && typeof req.body === 'object' ? req.body : {};
  if (b.Website) return res.status(200).json({ok: true}); // hidden field filled in: a bot
  const d = {};
  for (const k in LIMIT) d[k] = String(b[k] ?? '').replace(/\r/g, '').trim().slice(0, LIMIT[k]);
  if (!d.Name || !d.Details || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(d.Email)) return res.status(400).json({error: 'Name, email and details are needed'});
  const {RESEND_API_KEY: key, ENQUIRY_TO: to, ENQUIRY_FROM: from} = process.env;
  if (!key || !to || !from) return res.status(503).json({error: 'Email is not set up yet'});
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: {authorization: `Bearer ${key}`, 'content-type': 'application/json'},
      body: JSON.stringify({from, to: [to], reply_to: d.Email, subject: `Website enquiry: ${(d.Service || 'General').replace(/\n/g, ' ')}`,
        text: Object.entries(d).filter(x => x[1]).map(x => `${x[0]}: ${x[1]}`).join('\n')})
    });
    if (!r.ok) { console.error('Resend', r.status); return res.status(502).json({error: 'Could not send'}); }
    return res.status(200).json({ok: true});
  } catch (e) { console.error('Resend', e.message); return res.status(502).json({error: 'Could not send'}); }
}
