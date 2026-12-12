const { test } = require('node:test');
const assert = require('node:assert');
const { roundTax, cartTotal } = require('../src/checkout');

test('roundTax rounds to cents', () => {
  assert.strictEqual(roundTax(100, 0.08), 8);
});

test('cartTotal sums price times qty', () => {
  assert.strictEqual(cartTotal([{ price: 10, qty: 2 }, { price: 5, qty: 1 }]), 25);
});
