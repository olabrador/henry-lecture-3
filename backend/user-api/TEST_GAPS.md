## User API — Test Coverage Gaps

**Base path**: `/api/users` (port 3002)

### Endpoints lacking tests
- POST `/api/users/register`
- POST `/api/users/login`
- GET `/api/users/:id`
- PUT `/api/users/:id`
- GET `/api/users`
- GET `/health`

### Uncovered functionality
- Controller (`userController`)
  - `register`: 400 on missing `email|password`; 500 error path; 409 conflict surfaced from service.
  - `login`: 400 on missing credentials; 401 on invalid credentials; 500 error path.
  - `getUser`: 404 when user not found; 500 error path.
  - `updateUser`, `getAllUsers`: generic 500 error paths.
- Service (`userService`)
  - `createUser`: duplicate email path; bcrypt hashing; returned shape excludes password.
  - `authenticateUser`: unknown email; wrong password; JWT creation and expiry (24h).
  - `getUserById`: not-found behavior.
  - `updateUser`: partial updates (firstName, lastName, balance); no-op updates; balance updates.
  - `getAllUsers`: ordering and large result sets.

### Edge cases to cover
- Input validation: invalid email formats; very long names; empty strings; trimming.
- Security: bcrypt/jwt failures; JWT expiry semantics.
- Data integrity: negative/non-numeric `balance`; attempts to update immutable fields.
- Database errors: connectivity, constraints, and transactionality around register/update.


