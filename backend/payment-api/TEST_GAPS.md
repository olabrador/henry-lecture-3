## Payment API — Test Coverage Gaps

**Base path**: `/api/payments` (port 3001)

### Endpoints lacking tests
- GET `/health`

### Endpoints covered by tests
- POST `/api/payments`
- GET `/api/payments/:id`
- GET `/api/payments/user/:userId`

### Remaining gaps in functionality coverage
- Controller (`paymentController`)
  - None critical for covered endpoints (400/404/500 branches are exercised).
- Service (`paymentService`)
  - Downstream call timeout semantics vs generic failure (tests currently use generic rejection).
  - `getUserPayments` ordering by `created_at DESC` not explicitly asserted.

### Covered edge cases (tests added)
- Missing required fields: `userId|amount|paymentMethod` (400).
- Random failure branch where `status === "failed"`.
- Downstream services (Transaction/Notification) failures as rejections; service continues and logs.
- Database errors on insert/select (500 paths).
- Invalid/non-numeric/negative `amount` currently accepted (documents lack of validation).
- Unsupported `currency` value passes through (documents lack of validation).
- Duplicate submissions create separate records (no idempotency).
- Invalid `id` format treated as not found (404).
- Empty and large user payment histories.

### Remaining edge cases to consider
- Explicit timeout handling for downstream calls (distinct from generic failure).
- Explicit assertion of ordering by `created_at DESC` for user payments.
- Idempotency strategy for duplicate submissions (design/implementation, then tests).
- Pagination for user payment history (if/when added).


