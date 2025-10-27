const request = require('supertest');
const Ajv = require('ajv');
const addFormats = require('ajv-formats');

jest.mock('../config/database', () => ({ query: jest.fn() }));
jest.mock('axios', () => ({ post: jest.fn() }));

const db = require('../config/database');
const axios = require('axios');
const app = require('../index');

const paymentSchema = require('../schemas/payment.schema.json');

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const validatePayment = ajv.compile(paymentSchema);

describe('Payment API contracts', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  function mockInsertPaymentBehavior() {
    db.query.mockImplementation((text, params) => {
      if (text && text.includes('INSERT INTO payments')) {
        return Promise.resolve({
          rows: [
            {
              id: params[0],
              user_id: params[1],
              amount: params[2],
              currency: params[3],
              payment_method: params[4],
              status: params[5],
              description: params[6],
              created_at: new Date().toISOString(),
            },
          ],
        });
      }
      throw new Error('Unexpected query in mock');
    });
  }

  test('POST /api/payments response matches schema', async () => {
    mockInsertPaymentBehavior();
    axios.post.mockResolvedValue({ status: 201, data: {} });
    jest.spyOn(Math, 'random').mockReturnValue(0.9);

    const res = await request(app)
      .post('/api/payments')
      .set('Idempotency-Key', 'contract-1')
      .send({ userId: 'u1', amount: 10.5, currency: 'USD', paymentMethod: 'card', description: 'test' });

    expect(res.status).toBe(201);
    const valid = validatePayment(res.body);
    if (!valid) {
      console.error(validatePayment.errors);
    }
    expect(valid).toBe(true);
    Math.random.mockRestore();
  });

  test('GET /api/payments/:id response matches schema', async () => {
    const row = {
      id: 'pay-1',
      user_id: 'u1',
      amount: 10.5,
      currency: 'USD',
      payment_method: 'card',
      status: 'completed',
      description: '',
      created_at: new Date().toISOString(),
    };
    db.query.mockResolvedValue({ rows: [row] });

    const res = await request(app).get('/api/payments/pay-1');
    expect(res.status).toBe(200);
    const valid = validatePayment(res.body);
    if (!valid) {
      console.error(validatePayment.errors);
    }
    expect(valid).toBe(true);
  });
});


