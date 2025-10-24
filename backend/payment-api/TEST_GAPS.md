## Payment API — Test Coverage Gaps

**Base path**: `/api/payments` (port 3001)

### Endpoints lacking tests
- POST `/api/payments`
- GET `/api/payments/:id`
- GET `/api/payments/user/:userId`
- GET `/health`

### Uncovered functionality
- Controller (`paymentController`)
  - `processPayment`: returns 400 when `userId|amount|paymentMethod` are missing; 500 error path.
  - `getPayment`: returns 404 when payment not found; 500 error path.
  - `getUserPayments`: 500 error path.
- Service (`paymentService`)
  - `processPayment`: DB insert success/failure; 90% success vs 10% failure branch; calls to Transaction API and Notification API (success, 4xx/5xx, timeout); logging of downstream failures.
  - `getPaymentById`: not-found behavior.
  - `getUserPayments`: empty result handling; ordering by `created_at DESC`.

### Edge cases to cover
- Invalid inputs: negative/zero or non-numeric `amount`; missing/unsupported `currency`; missing `paymentMethod`.
- Random failure path where `status === "failed"`.
- Duplicate transactions: repeated payment submissions causing duplicate transaction records; idempotency handling for retries.
- Downstream services (Transaction/Notification) unreachable, 4xx/5xx responses, and timeouts.
- Database errors: connectivity, constraint violations.
- Invalid or non-existent `id`; very large user histories (no pagination).


