import test from 'node:test';
import assert from 'node:assert/strict';
import { initials, signIn, signOut, signUp } from '../lib/session.js';

const EMPTY = { accounts: {}, current: null };

test('kayıttan sonra aynı e-postayla girişte ad korunur', () => {
  let s = signUp(EMPTY, { name: 'Ayşe Yılmaz', email: 'Ayse@Ornek.com' });
  s = signIn(signOut(s), ' ayse@ornek.com ');
  assert.equal(s.accounts[s.current].name, 'Ayşe Yılmaz');
});

test('çıkışta hesap silinmez, oturum kapanır', () => {
  const s = signOut(signUp(EMPTY, { name: 'Ayşe', email: 'a@ornek.com' }));
  assert.equal(s.current, null);
  assert.ok(s.accounts['a@ornek.com']);
});

test('kayıtta şifre saklanmaz', () => {
  const s = signUp(EMPTY, { name: 'Ayşe', email: 'a@ornek.com', password: 'gizli123' });
  assert.ok(!JSON.stringify(s).includes('gizli123'));
});

test('baş harfler', () => {
  assert.equal(initials('Ayşe Nur Yılmaz'), 'AN');
  assert.equal(initials('ilker'), 'İ');
  assert.equal(initials(''), '');
});
