import { sleep } from 'k6';
import { postPayment } from './helpers.js';

// Smoke test: minimal load, quick validation that the system works under light load
// Good for local dev testing
export const options = {
  vus: 5, // 5 virtual users
  duration: '1m',
  thresholds: {
    http_req_failed: ['rate<0.01'], // <1% errors
    http_req_duration: ['p(95)<500'], // 95% under 500ms
  },
};

export default function () {
  postPayment('a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d');
  sleep(1); // pacing: per virtual user ≈ 1 request per second
}

