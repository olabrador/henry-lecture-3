const request = require("supertest");

// Mock DB and axios BEFORE loading the app (which pulls in services)
jest.mock("../config/database", () => ({
  query: jest.fn(),
}));
jest.mock("axios", () => ({
  post: jest.fn(),
}));

const db = require("../config/database");
const axios = require("axios");

// Ensure env URLs exist (used by paymentService)
process.env.TRANSACTION_API_URL = process.env.TRANSACTION_API_URL || "http://transaction-api:3003";
process.env.NOTIFICATION_API_URL = process.env.NOTIFICATION_API_URL || "http://notification-api:3004";

// Load the app AFTER mocks
const app = require("../index");

describe("Payment API endpoints (/api/payments)", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("POST /api/payments", () => {
    const validBody = {
      userId: "user-1",
      amount: 100.5,
      currency: "USD",
      paymentMethod: "card",
      description: "Test payment",
    };

    function mockInsertPaymentBehavior() {
      db.query.mockImplementation((text, params) => {
        if (text && text.includes("INSERT INTO payments")) {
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
        throw new Error("Unexpected query in mock");
      });
    }

    test("creates a payment (201) with valid body", async () => {
      mockInsertPaymentBehavior();
      axios.post.mockResolvedValue({ status: 201, data: {} }); // downstream OK
      jest.spyOn(Math, "random").mockReturnValue(0.9); // completed branch

      const res = await request(app).post("/api/payments").send(validBody);
      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty("id");
      expect(res.body).toHaveProperty("status", "completed");
      expect(db.query).toHaveBeenCalled();
      expect(axios.post).toHaveBeenCalledTimes(2);
      Math.random.mockRestore();
    });

    test("400 when required fields missing", async () => {
      const res = await request(app).post("/api/payments").send({ amount: 10 });
      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty("error");
      expect(db.query).not.toHaveBeenCalled();
      expect(axios.post).not.toHaveBeenCalled();
    });

    test("handles random failure branch (status=failed)", async () => {
      mockInsertPaymentBehavior();
      axios.post.mockResolvedValue({ status: 201, data: {} });
      jest.spyOn(Math, "random").mockReturnValue(0.05); // failed branch

      const res = await request(app).post("/api/payments").send(validBody);
      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty("status", "failed");
      Math.random.mockRestore();
    });

    test("continues when downstream services fail (axios errors)", async () => {
      mockInsertPaymentBehavior();
      axios.post.mockRejectedValueOnce(new Error("transaction service down"));
      axios.post.mockRejectedValueOnce(new Error("notification service down"));
      jest.spyOn(Math, "random").mockReturnValue(0.9);

      const res = await request(app).post("/api/payments").send(validBody);
      expect(res.status).toBe(201);
      expect(axios.post).toHaveBeenCalledTimes(2);
      Math.random.mockRestore();
    });

    test("500 when database insert fails", async () => {
      db.query.mockRejectedValue(new Error("db failure"));
      axios.post.mockResolvedValue({ status: 201, data: {} });
      jest.spyOn(Math, "random").mockReturnValue(0.9);

      const res = await request(app).post("/api/payments").send(validBody);
      expect(res.status).toBe(500);
      Math.random.mockRestore();
    });

    test("edge: negative amount currently accepted (documents lack of validation)", async () => {
      mockInsertPaymentBehavior();
      axios.post.mockResolvedValue({ status: 201, data: {} });
      jest.spyOn(Math, "random").mockReturnValue(0.9);

      const res = await request(app)
        .post("/api/payments")
        .send({ ...validBody, amount: -50 });
      expect(res.status).toBe(201);
      Math.random.mockRestore();
    });

    test("edge: non-numeric amount currently accepted (documents lack of validation)", async () => {
      mockInsertPaymentBehavior();
      axios.post.mockResolvedValue({ status: 201, data: {} });
      jest.spyOn(Math, "random").mockReturnValue(0.9);

      const res = await request(app)
        .post("/api/payments")
        .send({ ...validBody, amount: "abc" });
      expect(res.status).toBe(201);
      Math.random.mockRestore();
    });

    test("edge: unsupported currency falls back/accepts as provided", async () => {
      mockInsertPaymentBehavior();
      axios.post.mockResolvedValue({ status: 201, data: {} });
      jest.spyOn(Math, "random").mockReturnValue(0.9);

      const res = await request(app)
        .post("/api/payments")
        .send({ ...validBody, currency: "XXX" });
      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty("currency", "XXX");
      Math.random.mockRestore();
    });

    test("edge: duplicate submissions create separate records (no idempotency)", async () => {
      mockInsertPaymentBehavior();
      axios.post.mockResolvedValue({ status: 201, data: {} });
      jest.spyOn(Math, "random").mockReturnValue(0.9);

      const res1 = await request(app).post("/api/payments").send(validBody);
      const res2 = await request(app).post("/api/payments").send(validBody);
      expect(res1.status).toBe(201);
      expect(res2.status).toBe(201);
      expect(res1.body.id).not.toBeUndefined();
      expect(res2.body.id).not.toBeUndefined();
      Math.random.mockRestore();
    });
  });

  describe("GET /api/payments/:id", () => {
    test("200 when payment exists", async () => {
      const paymentRow = {
        id: "pay-1",
        user_id: "user-1",
        amount: 42,
        currency: "USD",
        payment_method: "card",
        status: "completed",
        description: "",
      };
      db.query.mockResolvedValue({ rows: [paymentRow] });

      const res = await request(app).get("/api/payments/pay-1");
      expect(res.status).toBe(200);
      expect(res.body).toMatchObject(paymentRow);
    });

    test("404 when payment not found", async () => {
      db.query.mockResolvedValue({ rows: [] });
      const res = await request(app).get("/api/payments/missing-id");
      expect(res.status).toBe(404);
    });

    test("500 when database fails", async () => {
      db.query.mockRejectedValue(new Error("db failure"));
      const res = await request(app).get("/api/payments/any");
      expect(res.status).toBe(500);
    });

    test("edge: invalid id format yields 404 (no validation, just not-found)", async () => {
      db.query.mockResolvedValue({ rows: [] });
      const res = await request(app).get("/api/payments/not-a-uuid");
      expect(res.status).toBe(404);
    });
  });

  describe("GET /api/payments/user/:userId", () => {
    test("200 with user payment history", async () => {
      const rows = [
        { id: "p1", user_id: "u1", amount: 10, currency: "USD" },
        { id: "p2", user_id: "u1", amount: 20, currency: "USD" },
      ];
      db.query.mockResolvedValue({ rows });

      const res = await request(app).get("/api/payments/user/u1");
      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(2);
    });

    test("200 with empty list when no payments", async () => {
      db.query.mockResolvedValue({ rows: [] });
      const res = await request(app).get("/api/payments/user/u1");
      expect(res.status).toBe(200);
      expect(res.body).toEqual([]);
    });

    test("500 when database fails", async () => {
      db.query.mockRejectedValue(new Error("db failure"));
      const res = await request(app).get("/api/payments/user/u1");
      expect(res.status).toBe(500);
    });

    test("edge: large history (handles many rows)", async () => {
      const manyRows = Array.from({ length: 1000 }).map((_, i) => ({
        id: `p${i}`,
        user_id: "u1",
        amount: i,
        currency: "USD",
      }));
      db.query.mockResolvedValue({ rows: manyRows });

      const res = await request(app).get("/api/payments/user/u1");
      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(1000);
    });
  });
});


