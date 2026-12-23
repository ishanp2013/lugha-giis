import test from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPairSync, createSign } from 'node:crypto';
import { verifyGoogleToken } from '../google-auth.mjs';

const { publicKey, privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const jwk = { ...publicKey.export({ format: 'jwk' }), kid: 'k1' };
const enc = o => Buffer.from(JSON.stringify(o)).toString('base64url');
const CLIENT = 'client-123.apps.googleusercontent.com';
const NOW = 1_800_000_000_000;
const sign = (claims, header = { alg: 'RS256', kid: 'k1' }, key = privateKey) => {
 const body = enc(header) + '.' + enc(claims);
 return body + '.' + createSign('RSA-SHA256').update(body).sign(key).toString('base64url');
};
const good = { iss: 'https://accounts.google.com', aud: CLIENT, exp: NOW / 1000 + 600, email: 'Kid@School.org', email_verified: true, name: 'Sam <b>Lee', sub: '1' };
const check = (token, extra = {}) => verifyGoogleToken(token, { clientId: CLIENT, now: NOW, keys: [jwk], ...extra });

test('accepts a valid Google token and cleans the name', async () => {
 const who = await check(sign(good));
 assert.equal(who.email, 'kid@school.org');
 assert.equal(who.name, 'Sam bLee');
});

test('rejects wrong audience, issuer, expiry, unverified email and bad signatures', async () => {
 await assert.rejects(check(sign({ ...good, aud: 'other' })));
 await assert.rejects(check(sign({ ...good, iss: 'https://evil.example' })));
 await assert.rejects(check(sign({ ...good, exp: NOW / 1000 - 5 })), /expired/);
 await assert.rejects(check(sign({ ...good, email_verified: false })), /not verified/);
 const other = generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey;
 await assert.rejects(check(sign(good, undefined, other)));
 await assert.rejects(check(sign(good, { alg: 'none', kid: 'k1' })));
 await assert.rejects(check('not.a.token.at.all'));
 await assert.rejects(check(sign(good, { alg: 'RS256', kid: 'unknown' })));
});

test('refuses everything when no client id is configured', async () => {
 await assert.rejects(verifyGoogleToken(sign(good), { clientId: '', keys: [jwk] }), /not set up/);
});

import { googleDomainAllowed } from '../google-auth.mjs';
test('only the school Google domain may sign in, unless the setting changes', () => {
  assert.equal(googleDomainAllowed('amina@globalschoolsalumni.org', {}), true);
  assert.equal(googleDomainAllowed('AMINA@GlobalSchoolsAlumni.org', {}), true);
  assert.equal(googleDomainAllowed('someone@gmail.com', {}), false);
  assert.equal(googleDomainAllowed('x@evilglobalschoolsalumni.org', {}), false);
  assert.equal(googleDomainAllowed('x@globalschoolsalumni.org.evil.com', {}), false);
  assert.equal(googleDomainAllowed('someone@gmail.com', { LUGHA_GOOGLE_DOMAINS: '*' }), true);
  assert.equal(googleDomainAllowed('a@one.org', { LUGHA_GOOGLE_DOMAINS: 'one.org, two.org' }), true);
  assert.equal(googleDomainAllowed('a@three.org', { LUGHA_GOOGLE_DOMAINS: 'one.org, two.org' }), false);
});
