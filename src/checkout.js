function roundTax(amount, rate) {
  // Round half away from zero to avoid banker's-rounding drift on .005 cases.
  const cents = amount * rate * 100;
  return (cents >= 0 ? Math.floor(cents + 0.5) : Math.ceil(cents - 0.5)) / 100;
}

function cartTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

module.exports = { roundTax, cartTotal };

function idempotencyKeyHeader(key) {
  return { 'Idempotency-Key': String(key) };
}

module.exports.idempotencyKeyHeader = idempotencyKeyHeader;

function paymentRetryMetric(attempts) {
  return { metric: 'payment_retries', value: attempts };
}

module.exports.paymentRetryMetric = paymentRetryMetric;
