import { sleep } from 'k6';
import { postPayment } from './helpers.js';

// Local-friendly soak test: sustained load over time to catch memory leaks and degradation
// 5 VUs for 5 minutes at moderate load (~6 RPS)
// Production would be 30 VUs for 30+ minutes, but this is scaled for local testing

export const options = {
  vus: 5, // 5 virtual users (VUs)
  duration: '5m', // 5 minutes duration
  thresholds: {
    http_req_failed: ['rate<0.01'], // <1% errors
    http_req_duration: ['p(95)<600'], // 95% under 600ms (watching for degradation)
  },
};

export default function () {
  postPayment('a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d');
  sleep(0.8); // pacing: 800ms sleep = slower, sustained load
}


