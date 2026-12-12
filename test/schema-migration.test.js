import { test } from 'node:test';
import assert from 'node:assert/strict';

// Intentional failing CI demo for Delivery Pulse seed data (Codegeist 2026).
// This assertion always fails so the PR shows a red CI check by design.
test('schema migration placeholder (intentional failure)', () => {
  assert.equal(1, 2);
});
