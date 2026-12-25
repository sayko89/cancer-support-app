import test from 'node:test';
import assert from 'node:assert/strict';
import { validateExperience, validateLogin, validateRegister } from '../lib/validation.js';

test('giriş: boş alanlar hata verir', () => {
  assert.deepEqual(Object.keys(validateLogin({ email: ' ', password: '' })), ['email', 'password']);
});

test('giriş: @ ya da alan adı olmayan e-posta kabul edilmez', () => {
  for (const email of ['ayse', 'ayse@', 'ayse@ornek', 'a b@ornek.com'])
    assert.ok(validateLogin({ email, password: 'x' }).email, email);
  assert.deepEqual(validateLogin({ email: ' ayse@ornek.com ', password: 'x' }), {});
});

test('kayıt: kısa şifre reddedilir', () => {
  const base = { name: 'Ayşe', email: 'ayse@ornek.com' };
  assert.ok(validateRegister({ ...base, password: '12345' }).password);
  assert.deepEqual(validateRegister({ ...base, password: '123456' }), {});
});

test('hikaye: boşlukla doldurulmuş metin uzunluk sınırını geçemez', () => {
  const errors = validateExperience({ title: 'ab      ', description: 'kısa' + ' '.repeat(30), category: null });
  assert.deepEqual(Object.keys(errors), ['title', 'description', 'category']);
});
