## Transaction API — Test Coverage Gaps

**Base path**: `/api/transactions` (port 3003)

### Endpoints lacking tests
- POST `/api/transactions`
- GET `/api/transactions`
- GET `/api/transactions/:id`
- GET `/api/transactions/user/:userId`
- GET `/health`

### Uncovered functionality
- Controller (`transactionController`)
  - `createTransaction`: 400 when `userId|amount|type` are missing; 500 error path.
  - `getTransaction`: 404 when not found; 500 error path.
  - `getAllTransactions`: `limit|offset` parsing, defaults, and 500 error path.
  - `getUserTransactions`: 500 error path.
- Service (`transactionService`)
  - `createTransaction`: DB insert success/failure; optional `paymentId` nullability.
  - `getTransactionById`: not-found behavior.
  - `getAllTransactions`: `limit|offset` boundaries; presence of joined user fields; ordering.
  - `getUserTransactions`: empty results and ordering.

### Edge cases to cover
- Invalid inputs: negative/zero or non-numeric `amount`; invalid `type|status|currency`.
- Query params: very large or non-numeric `limit|offset`.
- IDs: invalid UUID formats; non-existent `id|userId`.
- Database errors: connectivity and constraints.


