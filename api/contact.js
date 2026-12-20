// Production entry point for Vercel. The local Express server uses the same handler.
import { createContactHandler } from '../server/contact.js';

export default createContactHandler();
