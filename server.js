import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import process from 'node:process';
import contact from './api/contact.js';

const app = express();
const env = process.env;
const port = Number(env.PORT || 3001);
app.disable('x-powered-by');
if (env.FRONTEND_ORIGIN) app.use(cors({ origin: env.FRONTEND_ORIGIN, methods: ['GET', 'POST'] }));
app.use(express.json({ limit: '32kb' }));
app.all('/api/contact', contact);

app.listen(port, env.API_HOST || undefined, () => console.log('Enquiry API listening on port ' + port));
