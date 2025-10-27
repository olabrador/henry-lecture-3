# Performance Testing (k6)

Production Target: ~10,000,000 payments/day ≈ ~115 requests/sec sustained.

**Note**: All test scenarios have been configured for **local machine testing** with reasonable load levels that won't crash your system. Production-level loads would be 5-10x higher.

## Prereqs
- Payment API running locally at `http://localhost:3001` (docker-compose or npm run dev)
- Install k6 or use Docker image `grafana/k6`

## Environment
- Base URL can be overridden with `K6_PAYMENT_BASE_URL` env var.

## Test Scenarios (Local-Friendly)

### 1. **Smoke Test** - Quick sanity check
- **File**: `perf/k6/smoke.test.js`
- **Load**: 5 VUs for 1 minute (~5 RPS)
- **Purpose**: Quick validation that the API works under minimal load

### 2. **Load Test** - Sustained baseline
- **File**: `perf/k6/load.test.js`
- **Load**: 10 VUs for 3 minutes (~20 RPS sustained)
- **Purpose**: Test sustained performance over time
- **Production**: Would be 60+ VUs for 10+ minutes (~120 RPS)

### 3. **Stress Test** - Find breaking point
- **File**: `perf/k6/stress.test.js`
- **Load**: Ramps from 5 → 15 → 30 VUs over 4 minutes (peak ~60 RPS)
- **Purpose**: Gradually increase load to find system limits
- **Production**: Would ramp to 200+ VUs (~400 RPS)

### 4. **Spike Test** - Sudden surge
- **File**: `perf/k6/spike.test.js`
- **Load**: Sudden spike from 5 → 50 VUs (peak ~100 RPS)
- **Purpose**: Test how system handles sudden traffic surge
- **Production**: Would spike to 400+ VUs (~800 RPS)

### 5. **Soak Test** - Long-term stability
- **File**: `perf/k6/soak.test.js`
- **Load**: 5 VUs for 5 minutes (~6 RPS)
- **Purpose**: Detect memory leaks and performance degradation over time
- **Production**: Would be 30+ VUs for 30+ minutes

## Running Tests Locally (Docker)

### 1. Start your services
```bash
# From repo root
docker compose up -d postgres payment-api
# Wait ~5s for readiness
```

### 2. Run a test scenario
```bash
cd backend/payment-api

# Quick smoke test (1 minute)
docker run --rm -i \
  -e K6_PAYMENT_BASE_URL=http://host.docker.internal:3001 \
  -v $(pwd):/work -w /work \
  grafana/k6 run perf/k6/smoke.test.js

# Load test (3 minutes, sustained load)
docker run --rm -i \
  -e K6_PAYMENT_BASE_URL=http://host.docker.internal:3001 \
  -v $(pwd):/work -w /work \
  grafana/k6 run perf/k6/load.test.js

# Stress test (4 minutes, gradually increasing)
docker run --rm -i \
  -e K6_PAYMENT_BASE_URL=http://host.docker.internal:3001 \
  -v $(pwd):/work -w /work \
  grafana/k6 run perf/k6/stress.test.js

# Spike test (~3 minutes, sudden surge)
docker run --rm -i \
  -e K6_PAYMENT_BASE_URL=http://host.docker.internal:3001 \
  -v $(pwd):/work -w /work \
  grafana/k6 run perf/k6/spike.test.js

# Soak test (5 minutes, stability check)
docker run --rm -i \
  -e K6_PAYMENT_BASE_URL=http://host.docker.internal:3001 \
  -v $(pwd):/work -w /work \
  grafana/k6 run perf/k6/soak.test.js
```

### 3. Adjust load on the fly (override config)
```bash
# Even lighter smoke test
docker run --rm -i \
  -e K6_PAYMENT_BASE_URL=http://host.docker.internal:3001 \
  -v $(pwd):/work -w /work \
  grafana/k6 run --vus 2 --duration 30s perf/k6/smoke.test.js
```

## Production/Staging Testing

For full production-level load testing, adjust the VUs and durations in each test file:
- Load: 60+ VUs for 10+ minutes
- Stress: Ramp to 200+ VUs
- Spike: Spike to 400+ VUs
- Soak: 30+ VUs for 30+ minutes

```bash
# Example: Full production load test
docker run --rm -i \
  -e K6_PAYMENT_BASE_URL=http://your-staging-url:3001 \
  -v $(pwd):/work -w /work grafana/k6 \
  run perf/k6/load.test.js
```

## Notes
- Each virtual user (VU) sends POST /api/payments with a unique Idempotency-Key.
- Thresholds aim for <1% errors and p95 latency under 500–700ms depending on scenario.
- Tune VUs, pacing (sleep), and duration to approximate target load for your environment.
