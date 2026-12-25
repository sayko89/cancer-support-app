import test from 'node:test';
import assert from 'node:assert/strict';
import { infos } from '../data/infos.js';
import { sampleExperiences } from '../data/experiences.js';
import { CATEGORIES } from '../lib/categories.js';
import { searchInfos } from '../lib/search.js';

const ids = (q) => searchInfos(infos, q).map((i) => i.id);

test('arama Türkçe harflere ve büyük-küçük harfe takılmaz', () => {
  assert.ok(ids('AĞRI').includes('3'));
  assert.deepEqual(ids('AĞRI'), ids('agri'));
  assert.deepEqual(ids('İMMÜNOTERAPİ'), ids('immunoterapi'));
  assert.ok(ids('immunoterapi').includes('2'));
});

test('boş arama bütün konuları, anlamsız arama hiçbirini getirir', () => {
  assert.equal(ids('  ').length, infos.length);
  assert.equal(ids('zzzz').length, 0);
});

test('her konunun içeriği ve https kaynağı var', () => {
  assert.equal(new Set(infos.map((i) => i.id)).size, infos.length);
  for (const info of infos) {
    assert.ok(info.sections.every((s) => s.text || s.items?.length), info.title);
    assert.match(info.source.url, /^https:\/\/www\.cancer\.gov\//);
  }
});

test('örnek hikayelerin kategorisi tanımlı', () => {
  const known = CATEGORIES.map((c) => c.id);
  assert.ok(sampleExperiences.every((e) => known.includes(e.category)));
});
