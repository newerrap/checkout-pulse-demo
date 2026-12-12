function roundTax(amount, rate) {
  return Math.round(amount * rate * 100) / 100;
}

function cartTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

module.exports = { roundTax, cartTotal };

function idempotencyKeyHeader(key) {
  return { 'Idempotency-Key': String(key) };
}

module.exports.idempotencyKeyHeader = idempotencyKeyHeader;
