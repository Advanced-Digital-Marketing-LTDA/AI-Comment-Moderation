import http from 'node:http';
import { baseHeaders } from '../src/lib/hosting-headers.mjs';

// The standalone adapter serves public files before middleware runs. Set the
// shared security headers on every response first; route headers still win.
const createServer = http.createServer;
http.createServer = (...args) => {
  const index = args.findIndex((arg) => typeof arg === 'function');
  const listener = args[index];
  args[index] = (req, res) => {
    for (const [key, value] of Object.entries(baseHeaders)) res.setHeader(key, value);
    return listener(req, res);
  };
  return createServer.apply(http, args);
};

await import('../dist/server/entry.mjs');
