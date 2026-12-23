import { createPublicKey, createVerify } from 'node:crypto';

/* Verifies a Google Sign-In ID token (a signed JWT) without any extra library. */
const CERTS_URL = 'https://www.googleapis.com/oauth2/v3/certs';
let cache = { keys: [], until: 0 };

export const googleClientId = () => (process.env.GOOGLE_CLIENT_ID || '').trim();

async function googleKeys() {
  if (cache.until > Date.now() && cache.keys.length) return cache.keys;
  const res = await fetch(CERTS_URL);
  if (!res.ok) throw new Error('Google certificates unavailable.');
  const keys = (await res.json()).keys || [];
  const age = Number(/max-age=(\d+)/.exec(res.headers.get('cache-control') || '')?.[1]) || 3600;
  cache = { keys, until: Date.now() + age * 1000 };
  return keys;
}

const b64 = part => Buffer.from(part.replace(/-/g, '+').replace(/_/g, '/'), 'base64');

/* Returns { email, name, sub } for a valid token, or throws an Error with a safe message. */
export async function verifyGoogleToken(credential, { clientId = googleClientId(), now = Date.now(), keys } = {}) {
  if (!clientId) throw new Error('Google sign-in is not set up.');
  const parts = typeof credential === 'string' ? credential.split('.') : [];
  if (parts.length !== 3 || credential.length > 4096) throw new Error('Invalid Google sign-in.');
  let header, claims;
  try { header = JSON.parse(b64(parts[0]).toString()); claims = JSON.parse(b64(parts[1]).toString()); }
  catch { throw new Error('Invalid Google sign-in.'); }
  if (header.alg !== 'RS256') throw new Error('Invalid Google sign-in.');
  const jwk = (keys || await googleKeys()).find(k => k.kid === header.kid);
  if (!jwk) throw new Error('Invalid Google sign-in.');
  const ok = createVerify('RSA-SHA256').update(parts[0] + '.' + parts[1]).verify(createPublicKey({ key: jwk, format: 'jwk' }), b64(parts[2]));
  if (!ok) throw new Error('Invalid Google sign-in.');
  if (!['https://accounts.google.com', 'accounts.google.com'].includes(claims.iss) || claims.aud !== clientId) throw new Error('Invalid Google sign-in.');
  if (!(Number(claims.exp) * 1000 > now)) throw new Error('This Google sign-in expired. Try again.');
  if (claims.email_verified !== true && claims.email_verified !== 'true') throw new Error('Your Google email is not verified.');
  const email = String(claims.email || '').toLowerCase();
  if (!/^[^ @]+@[^ @]+\.[^ @]+$/.test(email) || email.length > 254) throw new Error('Invalid Google sign-in.');
  return { email, name: String(claims.name || '').replace(/[<>]/g, '').slice(0, 32), sub: String(claims.sub || '') };
}

/* Only school accounts may sign in with Google. LUGHA_GOOGLE_DOMAINS="a.org,b.org" (default: the school domain); "*" allows any Google account. */
export function googleDomains(env = process.env) {
  const raw = env.LUGHA_GOOGLE_DOMAINS || 'globalschoolsalumni.org';
  return String(raw).split(/[,\s]+/).map(x => x.trim().toLowerCase().replace(/^@/, '')).filter(Boolean);
}
export function googleDomainAllowed(email, env = process.env) {
  const list = googleDomains(env);
  if (list.includes('*')) return true;
  const domain = String(email || '').toLowerCase().split('@').pop();
  return list.includes(domain);
}
