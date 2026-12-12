import { test } from 'node:test';
import assert from 'node:assert/strict';
import { retryDelayMs } from '../src/webhook-retry.js';

test('retry delay doubles and caps', () => {
  assert.equal(retryDelayMs(0), 1000);
  assert.equal(retryDelayMs(1), 2000);
  assert.equal(retryDelayMs(10), 30000);
});
