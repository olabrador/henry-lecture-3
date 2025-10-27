import { sleep } from 'k6';
import { postPayment } from './helpers.js';

// Local-friendly stress test: gradually increase load to find limits
// Ramps from 5 VUs -> 15 VUs -> 30 VUs to progressively test system capacity
// Production would ramp to 200+ VUs, but this is scaled for local testing

export const options = {
  stages: [
    { duration: '1m', target: 5 },   // warm up: ~10 RPS
    { duration: '1m', target: 15 },  // increase: ~30 RPS
    { duration: '1m', target: 30 },  // stress: ~60 RPS
    { duration: '1m', target: 0 },   // ramp down
  ],
  thresholds: {
    http_req_failed: ['rate<0.02'], // <2% errors (slightly more lenient for stress)
    http_req_duration: ['p(95)<700'], // 95% under 700ms
  },
};

export default function () {
  postPayment('a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d');
  sleep(0.5); // pacing: 500ms sleep between requests
}


