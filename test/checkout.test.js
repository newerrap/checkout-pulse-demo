const { test } = require('node:test');
const assert = require('node:assert');
const { roundTax, cartTotal } = require('../src/checkout');

test('roundTax rounds to cents', () => {
  assert.strictEqual(roundTax(100, 0.08), 8);
});

test('cartTotal sums price times qty', () => {
  assert.strictEqual(cartTotal([{ price: 10, qty: 2 }, { price: 5, qty: 1 }]), 25);
});

const { idempotencyKeyHeader } = require('../src/checkout');

test('idempotencyKeyHeader builds header', () => {
  assert.deepStrictEqual(idempotencyKeyHeader('abc-123'), { 'Idempotency-Key': 'abc-123' });
});

test('roundTax handles half-cent edge case', () => {
  assert.strictEqual(roundTax(10.05, 0.1), 1.01);
});

const { paymentRetryMetric } = require('../src/checkout');

test('paymentRetryMetric reports attempts', () => {
  assert.deepStrictEqual(paymentRetryMetric(3), { metric: 'payment_retries', value: 3 });
});

const { checkoutErrorCopy } = require('../src/checkout');

test('checkoutErrorCopy returns friendly messages', () => {
  assert.match(checkoutErrorCopy('card_declined'), /declined/);
  assert.match(checkoutErrorCopy('unknown'), /try again/);
});
