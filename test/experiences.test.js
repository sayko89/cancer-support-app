import test from 'node:test';
import assert from 'node:assert/strict';
import { createExperience, isExperienceList, removeExperience } from '../lib/experiences.js';
import { formatDate } from '../lib/date.js';

const fields = { title: ' Başlık ', description: ' Metin ', category: 'patient', owner: 'a@ornek.com' };

test('aynı anda eklenen iki hikayenin kimliği farklıdır', () => {
  const now = new Date();
  assert.notEqual(createExperience(fields, now).id, createExperience(fields, now).id);
});

test('başlık ve metin kırpılır', () => {
  const e = createExperience(fields);
  assert.equal(e.title, 'Başlık');
  assert.equal(e.description, 'Metin');
});

test('hikayeyi yalnızca yazan hesap silebilir', () => {
  const e = createExperience(fields);
  assert.equal(removeExperience([e], e.id, 'b@ornek.com').length, 1);
  assert.equal(removeExperience([e], e.id, 'a@ornek.com').length, 0);
});

test('bozuk kayıt tanınır', () => {
  assert.equal(isExperienceList([createExperience(fields)]), true);
  assert.equal(isExperienceList({}), false);
  assert.equal(isExperienceList([null]), false);
});

test('tarih Türkçe yazılır', () => {
  assert.equal(formatDate('2025-02-14T12:00:00.000Z'), '14 Şubat 2025');
  assert.equal(formatDate('bozuk'), '');
});
