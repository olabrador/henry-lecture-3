import { sleep } from 'k6';
import { postPayment } from './helpers.js';

// Local-friendly load test: sustained baseline load
// 10 VUs with 500ms pacing = ~20 RPS (requests per second) for 3 minutes
// Production target would be ~120 RPS (10M payments/day), but this is scaled for local testing

export const options = {
  vus: 10, // 10 virtual users (VUs)
  duration: '3m', // 3 minutes duration
  thresholds: {
    http_req_failed: ['rate<0.01'], // <1% errors
    http_req_duration: ['p(95)<500'], // 95% of requests under 500ms
  },
};

export default function () {
  postPayment('a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d');
  sleep(0.5); // pacing: 500ms sleep between requests per VU ≈ 2 requests/sec per VU
}


