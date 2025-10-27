import { sleep } from 'k6';
import { postPayment } from './helpers.js';

// Local-friendly spike test: sudden surge in traffic
// Simulates a sudden load spike from 5 VUs to 50 VUs (~100 RPS peak)
// Production would spike to 400+ VUs, but this is scaled for local testing

export const options = {
  stages: [
    { duration: '30s', target: 5 },   // baseline: ~10 RPS
    { duration: '10s', target: 50 },  // sudden spike: ~100 RPS
    { duration: '1m', target: 50 },   // sustain spike
    { duration: '30s', target: 5 },   // recover
    { duration: '30s', target: 0 },   // ramp down
  ],
  thresholds: {
    http_req_failed: ['rate<0.05'], // <5% errors (lenient for spike)
    http_req_duration: ['p(99)<1500'], // 99th percentile under 1.5s
  },
};

export default function () {
  postPayment('a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d');
  sleep(0.5); // pacing: 500ms sleep between requests
}


