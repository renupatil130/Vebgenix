import nodemailer from 'nodemailer';
import { Buffer } from 'node:buffer';
import process from 'node:process';
import { projectTypes, validateEnquiry } from '../src/enquiry.js';

const maxBytes = 32 * 1024;

function createMailer(env) {
  const port = Number(env.SMTP_PORT);
  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS || !env.RECEIVER_EMAIL ||
      !Number.isInteger(port) || port < 1 || port > 65535) return null;

  const secure = env.SMTP_SECURE ? env.SMTP_SECURE.trim() === 'true' : port === 465;
  return nodemailer.createTransport({
    host: env.SMTP_HOST.trim(),
    port,
    secure,
    requireTLS: !secure,
    auth: { user: env.SMTP_USER.trim(), pass: env.SMTP_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 6000,
    socketTimeout: 12000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
}

// Vercel parses JSON for Node functions. Express does so via express.json().
export function createContactHandler(env = process.env, transport = createMailer(env)) {
  return async function contact(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Robots-Tag', 'noindex');
    if (req.method === 'GET') {
      // This reports configuration only. Never connect to SMTP on a page view.
      return res.status(200).json({ available: Boolean(transport) });
    }
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'GET, POST');
      return res.status(405).json({ success: false });
    }
    if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] || '')) {
      return res.status(415).json({ success: false });
    }
    let fields;
    try {
      fields = req.body;
      if (typeof fields === 'string') fields = JSON.parse(fields);
    } catch {
      return res.status(400).json({ success: false });
    }
    if (!fields || typeof fields !== 'object' || Array.isArray(fields)) {
      return res.status(400).json({ success: false });
    }
    if (Buffer.byteLength(JSON.stringify(fields)) > maxBytes) {
      return res.status(413).json({ success: false });
    }
    const errors = validateEnquiry(fields);
    if (Object.keys(errors).length) return res.status(400).json({ success: false, errors });
    if (!transport) return res.status(503).json({ success: false, message: 'Email is unavailable.' });

    const { name, email, company, type, details } = fields;
    try {
      const result = await transport.sendMail({
        from: { name: 'Vebgenix', address: env.SMTP_USER.trim() },
        replyTo: { name: name.trim(), address: email.trim() },
        to: env.RECEIVER_EMAIL.trim(),
        subject: 'Project enquiry from ' + name.trim(),
        text: [
          'Name: ' + name.trim(),
          'Email: ' + email.trim(),
          'Company: ' + (company?.trim() || 'Not provided'),
          'Service: ' + (projectTypes[type] || 'Not selected'),
          '',
          details.trim(),
        ].join('\n'),
      });
      if (!result.accepted?.length) throw new Error('No recipient accepted');
      return res.status(200).json({ success: true });
    } catch (error) {
      // The provider's full error can contain customer data or credentials.
      console.error('Enquiry delivery failed', error.code || 'REJECTED', error.responseCode || '');
      return res.status(502).json({ success: false, message: 'Unable to send enquiry.' });
    }
  };
}
