import http from 'k6/http';
import { check } from 'k6';

export const BASE_URL = __ENV.K6_PAYMENT_BASE_URL || 'http://localhost:3001';

export function buildIdempotencyKey() {
  // __VU: current virtual user id; __ITER: current iteration number within that VU
  return `${__VU}-${__ITER}-${Date.now()}`;
}

export function makePaymentBody(userId) {
  const amount = Number((Math.random() * 100 + 1).toFixed(2));
  const methods = ['credit_card', 'debit_card', 'paypal', 'bank_transfer'];
  const paymentMethod = methods[Math.floor(Math.random() * methods.length)];
  return JSON.stringify({
    userId: userId || 'u1',
    amount,
    currency: 'USD',
    paymentMethod,
    description: 'k6 perf test',
  });
}

export function postPayment(userId) {
  const url = `${BASE_URL}/api/payments`;
  const headers = {
    'Content-Type': 'application/json',
    'Idempotency-Key': buildIdempotencyKey(),
  };
  const res = http.post(url, makePaymentBody(userId), { headers });
  check(res, {
    'HTTP status is 201 Created': (r) => r.status === 201,
  });
  return res;
}


