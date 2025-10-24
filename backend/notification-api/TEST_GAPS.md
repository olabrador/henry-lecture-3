## Notification API — Test Coverage Gaps

**Base path**: `/api/notifications` (port 3004)

### Endpoints lacking tests
- POST `/api/notifications`
- GET `/api/notifications/user/:userId`
- PUT `/api/notifications/:id/read`
- DELETE `/api/notifications/:id`
- GET `/health`

### Uncovered functionality
- Controller (`notificationController`)
  - `createNotification`: 400 on missing `userId|type|message`; 500 error path.
  - `getUserNotifications`: `unreadOnly` query filter (`"true"` only) behavior; 500 error path.
  - `markAsRead`: 404 when notification not found; 500 error path.
  - `deleteNotification`: 500 error path.
- Service (`notificationService`)
  - `createNotification`: metadata JSON handling; DB insert success/failure.
  - `getUserNotifications`: unread filter correctness; ordering by `created_at DESC`.
  - `markAsRead`: not-found behavior; idempotency expectations.
  - `deleteNotification`: deleting nonexistent `id`.

### Edge cases to cover
- Input validation: invalid `type`; extremely large `message`.
- Query params: non-boolean `unreadOnly`; casing; default behavior when absent.
- Concurrency: concurrent mark-as-read and delete; idempotency.
- Database errors: connectivity and constraints.


