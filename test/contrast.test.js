import test from 'node:test';
import assert from 'node:assert/strict';
import { Colors } from '../constants/colors.js';
import { CATEGORIES } from '../lib/categories.js';

function luminance(hex) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

test('metin renkleri en az 4,5:1 kontrast verir (WCAG AA)', () => {
  const pairs = [
    ['#FFFFFF', Colors.primary],
    ['#FFFFFF', Colors.danger],
    [Colors.danger, Colors.surface],
    [Colors.warningText, Colors.warningBg],
    ...[Colors.primary, Colors.textPrimary, Colors.textSecondary, Colors.textMuted].flatMap((c) => [
      [c, Colors.surface],
      [c, Colors.background],
    ]),
    ...CATEGORIES.map((c) => [c.text, c.bg]),
  ];
  for (const [fg, bg] of pairs) assert.ok(contrast(fg, bg) >= 4.5, `${fg} / ${bg}: ${contrast(fg, bg).toFixed(2)}`);
});
