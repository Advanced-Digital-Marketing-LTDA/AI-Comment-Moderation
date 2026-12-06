import http from 'node:http';
import { baseHeaders } from '../src/lib/hosting-headers.mjs';

// The standalone adapter serves public files before middleware runs. Set the
// shared security headers on every response first; route headers still win.
const createServer = http.createServer;
const withBaseHeaders = (listener) => (req, res) => {
  for (const [key, value] of Object.entries(baseHeaders)) res.setHeader(key, value);
  return listener(req, res);
};
http.createServer = (...args) =>
  createServer.apply(
    http,
    args.map((arg) => (typeof arg === 'function' ? withBaseHeaders(arg) : arg)),
  );

await import('../dist/server/entry.mjs');
