import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import 'dotenv/config';
import process from 'node:process';
import { validateEnquiry, projectTypes } from './src/enquiry.js';

const app = express();
const env = process.env;
const port = Number(env.PORT || 3001);
app.disable('x-powered-by');
if (env.FRONTEND_ORIGIN) app.use(cors({ origin: env.FRONTEND_ORIGIN, methods: ['POST'] }));
app.use(express.json({ limit: '32kb' }));

const configured = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'RECEIVER_EMAIL'].every(
  (key) => env[key],
);
const transport =
  configured &&
  nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: Number(env.SMTP_PORT),
    secure: env.SMTP_SECURE === 'true',
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });

app.post('/api/contact', async (req, res) => {
  const fields = req.body ?? {};
  const errors = validateEnquiry(fields);
  if (Object.keys(errors).length) return res.status(400).json({ success: false, errors });
  if (!transport) return res.status(503).json({ success: false, message: 'Email is unavailable.' });
  const { name, email, company, type, details } = fields;
  try {
    const result = await transport.sendMail({
      from: { name: 'Vebgenix', address: env.SMTP_USER },
      replyTo: { name: name.trim(), address: email.trim() },
      to: env.RECEIVER_EMAIL,
      subject: 'Project enquiry from ' + name.trim(),
      text: [
        'Name: ' + name,
        'Email: ' + email,
        'Company: ' + (company || 'Not provided'),
        'Service: ' + (projectTypes[type] || 'Not selected'),
        '',
        details.trim(),
      ].join('\n'),
    });
    if (!result.accepted?.length) throw new Error('No recipients accepted');
    res.json({ success: true });
  } catch {
    res.status(502).json({ success: false, message: 'Unable to send enquiry.' });
  }
});

app.listen(port, env.API_HOST || undefined, () => console.log('Enquiry API listening on port ' + port));
