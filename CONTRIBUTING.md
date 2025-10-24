# Contributing Guidelines

Thank you for considering contributing to the Payment Platform project!

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/payment-platform.git`
3. Create a feature branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Commit your changes: `git commit -m "Add your feature"`
6. Push to your fork: `git push origin feature/your-feature-name`
7. Create a Pull Request

## Development Workflow

### Branch Naming Convention

- `feature/` - New features
- `bugfix/` - Bug fixes
- `hotfix/` - Urgent production fixes
- `refactor/` - Code refactoring
- `docs/` - Documentation updates

Examples:

- `feature/add-payment-retry`
- `bugfix/fix-transaction-calculation`
- `refactor/optimize-database-queries`

### Commit Messages

Follow conventional commit format:

```
type(scope): subject

body

footer
```

Types:

- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Formatting
- `refactor` - Code restructuring
- `test` - Adding tests
- `chore` - Maintenance

Examples:

```
feat(payment-api): add retry mechanism for failed payments

Implement automatic retry logic for payments that fail due to
network issues. Retries happen with exponential backoff.

Closes #123
```

## Code Standards

### JavaScript/Node.js

- Use ES6+ features
- Follow ESLint configuration
- Use async/await instead of callbacks
- Handle errors properly with try-catch
- Add JSDoc comments for functions

Example:

```javascript
/**
 * Process a payment transaction
 * @param {Object} paymentData - Payment information
 * @param {string} paymentData.userId - User ID
 * @param {number} paymentData.amount - Payment amount
 * @returns {Promise<Object>} Processed payment object
 */
async function processPayment(paymentData) {
  try {
    // Implementation
  } catch (error) {
    console.error("Payment processing error:", error);
    throw error;
  }
}
```

### React

- Use functional components with hooks
- Keep components small and focused
- Use PropTypes or TypeScript for type checking
- Follow component file structure:
  ```
  ComponentName.js
  ComponentName.css
  ComponentName.test.js
  ```

### CSS

- Use BEM naming convention
- Keep styles modular
- Avoid inline styles
- Use CSS variables for theming

## Testing

### Running Tests

```bash
# All tests
npm test

# Specific service
cd backend/payment-api && npm test

# With coverage
npm test -- --coverage
```

### Writing Tests

- Write unit tests for business logic
- Write integration tests for API endpoints
- Mock external dependencies
- Aim for meaningful test coverage (not just high numbers)

Example:

```javascript
describe("Payment Service", () => {
  describe("processPayment", () => {
    it("should process valid payment successfully", async () => {
      const payment = await processPayment({
        userId: "test-user",
        amount: 100,
        currency: "USD",
      });

      expect(payment).toBeDefined();
      expect(payment.status).toBe("completed");
    });

    it("should throw error for invalid amount", async () => {
      await expect(
        processPayment({ userId: "test-user", amount: -10 })
      ).rejects.toThrow("Invalid amount");
    });
  });
});
```

## Pull Request Process

1. **Update documentation** - Update README.md and relevant docs
2. **Add tests** - Include tests for new features
3. **Run linting** - Ensure code passes linting
4. **Update CHANGELOG** - Add entry for your changes
5. **Request review** - Tag relevant reviewers

### PR Title Format

```
[Type] Brief description

Example:
[Feature] Add payment retry mechanism
[Bugfix] Fix transaction calculation error
[Docs] Update API documentation
```

### PR Description Template

```markdown
## Description

Brief description of changes

## Type of Change

- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing

How has this been tested?

## Checklist

- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] Tests added/updated
- [ ] All tests passing
- [ ] No new warnings
```

## Code Review Guidelines

### For Authors

- Keep PRs focused and small
- Respond to feedback constructively
- Update PR based on review comments
- Be patient with the review process

### For Reviewers

- Be respectful and constructive
- Focus on code quality and maintainability
- Suggest improvements, don't demand them
- Approve when ready or request changes with clear reasoning

## Database Changes

### Migration Process

1. Create migration script
2. Test on local database
3. Document changes
4. Include rollback script

Example migration:

```sql
-- Migration: Add payment_method_details column
-- Date: 2024-01-01
-- Author: Your Name

ALTER TABLE payments
ADD COLUMN payment_method_details JSONB;

-- Rollback:
-- ALTER TABLE payments DROP COLUMN payment_method_details;
```

## API Changes

### Breaking Changes

- Avoid breaking changes when possible
- If necessary, version the API (v1, v2)
- Provide migration guide
- Maintain backward compatibility period

### New Endpoints

Document new endpoints:

````markdown
### POST /api/payments/retry

Retry a failed payment

**Request:**

```json
{
  "paymentId": "uuid",
  "reason": "network_error"
}
```
````

**Response:**

```json
{
  "id": "uuid",
  "status": "completed",
  "retryCount": 1
}
```

```

## Questions?

- Check existing issues and discussions
- Ask in PR comments
- Contact maintainers

Thank you for contributing!

```
