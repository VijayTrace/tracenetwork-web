const nodemailer = require('nodemailer');
const { SMTP, NOTIFY_TO } = require('./config');

let transport = null;
if (SMTP.host) {
  transport = nodemailer.createTransport({
    host: SMTP.host, port: SMTP.port, secure: SMTP.secure,
    auth: SMTP.user ? { user: SMTP.user, pass: SMTP.pass } : undefined
  });
}

async function notifyEnquiry(enq, settings) {
  const to = (settings.notifyEmail || NOTIFY_TO || '').trim();
  if (!transport || !to) return false;
  const rows = Object.entries({
    Type: enq.type, Name: enq.name, Company: enq.company, Email: enq.email, Phone: enq.phone,
    Service: enq.service, 'Zoho application': enq.app, 'Zoho service': enq.zsvc, Page: enq.page, Message: enq.message
  }).filter(([, v]) => v);
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  try {
    await transport.sendMail({
      from: SMTP.from, to, replyTo: enq.email,
      subject: `New website enquiry – ${enq.name}${enq.company ? ' (' + enq.company + ')' : ''}`,
      text
    });
    return true;
  } catch (e) {
    console.error('[mail] could not send enquiry notification:', e.message);
    return false;
  }
}

module.exports = { notifyEnquiry, enabled: () => !!transport };
