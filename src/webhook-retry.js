// Demo seed data for Delivery Pulse (Codegeist 2026).
// Small retry helper for webhook signature verification.
export function retryDelayMs(attempt) {
  if (attempt < 0) throw new Error('attempt must be >= 0');
  return Math.min(1000 * 2 ** attempt, 30000);
}
