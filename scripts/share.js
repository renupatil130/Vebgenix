import { once } from 'node:events';
import { networkInterfaces } from 'node:os';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import express from 'express';
import dotenv from 'dotenv';
import { build } from 'vite';

const root = fileURLToPath(new URL('../', import.meta.url));
process.chdir(root);
const lan = process.argv.includes('--lan');
const output = 'dist-share';
const privateIp = /^(?:10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.)/;

function localAddress() {
  const addresses = Object.values(networkInterfaces()).flat()
    .filter((ip) => !ip.internal && ip.family === 'IPv4' && privateIp.test(ip.address))
    .map((ip) => ip.address);
  const requested = process.argv[process.argv.indexOf('--lan') + 1];
  if (requested && addresses.includes(requested)) return requested;
  if (!requested && addresses.length === 1) return addresses[0];
  if (!addresses.length) throw new Error('Join a local network before sharing over LAN.');
  throw new Error('Choose a local address with npm run share:lan -- <IP> from ' + addresses.join(', '));
}

let server;
let tunnel;
async function stop() {
  server?.close();
  server?.closeAllConnections();
  if (tunnel) await tunnel.close();
}

async function start() {
  if (!lan) {
    dotenv.config({ path: ['.env.local', '.env'], quiet: true });
    if (!process.env.NGROK_AUTHTOKEN?.trim()) {
      throw new Error('Set NGROK_AUTHTOKEN in .env.local using https://dashboard.ngrok.com/get-started/your-authtoken then run npm run share again.');
    }
  }

  const host = lan ? localAddress() : '127.0.0.1';
  await build({ root, mode: 'share', build: { outDir: output, emptyOutDir: true } });
  const app = express();
  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.set('X-Robots-Tag', 'noindex, nofollow');
    res.set('X-Content-Type-Options', 'nosniff');
    next();
  });
  app.use(express.static(output, { dotfiles: 'ignore', redirect: false }));
  app.use((_req, res) => res.sendStatus(404));

  server = app.listen(lan ? 4173 : 0, host);
  await once(server, 'listening');
  const address = 'http://' + host + ':' + server.address().port;
  if (!lan) {
    const ngrok = await import('@ngrok/ngrok');
    try {
      const domain = process.env.NGROK_DOMAIN?.trim();
      tunnel = await ngrok.forward({
        addr: address,
        authtoken_from_env: true,
        ...(domain && { domain }),
      });
    } catch (error) {
      // Some ngrok authentication errors contain the supplied credential.
      const code = String(error).match(/ERR_NGROK_\d+/)?.[0];
      throw new Error('Unable to open ngrok. Check your account token, domain and network.' + (code ? ' ' + code : ''), { cause: error });
    }
  }
  console.log('Vebgenix ' + (lan ? 'LAN' : 'public') + ' preview: ' + (tunnel?.url() ?? address));
  console.log('Keep this process running. Press Ctrl+C to stop sharing.');
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
}

start().catch(async (error) => {
  console.error(error.message);
  await stop();
  process.exitCode = 1;
});
