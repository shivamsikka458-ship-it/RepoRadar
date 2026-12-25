import test from 'node:test';
import assert from 'node:assert/strict';
import { availablePages, formatDate, formatNumber } from '../src/utils/format.js';

test('formats compact counts and dates safely', () => {
  assert.equal(formatNumber(1200), '1.2K');
  assert.equal(formatNumber(0), '0');
  assert.equal(formatDate('2024-02-03T15:00:00Z'), 'Feb 3, 2024');
  assert.equal(formatDate(null), 'Unknown date');
  assert.equal(formatDate('invalid'), 'Unknown date');
});

test('limits pages to the GitHub search window', () => {
  assert.equal(availablePages(0), 0);
  assert.equal(availablePages(12), 1);
  assert.equal(availablePages(13), 2);
  assert.equal(availablePages(100000), 84);
});
