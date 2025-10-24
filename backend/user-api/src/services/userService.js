const db = require("../config/database");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");

const JWT_SECRET =
  process.env.JWT_SECRET || "your-secret-key-change-in-production";

const createUser = async (userData) => {
  const existingUser = await db.query("SELECT * FROM users WHERE email = $1", [
    userData.email,
  ]);

  if (existingUser.rows.length > 0) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(userData.password, 10);
  const userId = uuidv4();

  const query = `
    INSERT INTO users (id, email, password, first_name, last_name, created_at)
    VALUES ($1, $2, $3, $4, $5, NOW())
    RETURNING id, email, first_name, last_name, created_at
  `;

  const values = [
    userId,
    userData.email,
    hashedPassword,
    userData.firstName || "",
    userData.lastName || "",
  ];
  const result = await db.query(query, values);

  return result.rows[0];
};

const authenticateUser = async (email, password) => {
  const result = await db.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);

  if (result.rows.length === 0) {
    throw new Error("Invalid credentials");
  }

  const user = result.rows[0];
  const isValidPassword = await bcrypt.compare(password, user.password);

  if (!isValidPassword) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, {
    expiresIn: "24h",
  });

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
    },
  };
};

const getUserById = async (userId) => {
  const query =
    "SELECT id, email, first_name, last_name, balance, created_at FROM users WHERE id = $1";
  const result = await db.query(query, [userId]);
  return result.rows[0];
};

const updateUser = async (userId, updates) => {
  const fields = [];
  const values = [];
  let paramCount = 1;

  if (updates.firstName) {
    fields.push(`first_name = $${paramCount++}`);
    values.push(updates.firstName);
  }
  if (updates.lastName) {
    fields.push(`last_name = $${paramCount++}`);
    values.push(updates.lastName);
  }
  if (updates.balance !== undefined) {
    fields.push(`balance = $${paramCount++}`);
    values.push(updates.balance);
  }

  values.push(userId);

  const query = `
    UPDATE users 
    SET ${fields.join(", ")}
    WHERE id = $${paramCount}
    RETURNING id, email, first_name, last_name, balance, created_at
  `;

  const result = await db.query(query, values);
  return result.rows[0];
};

const getAllUsers = async () => {
  const query =
    "SELECT id, email, first_name, last_name, balance, created_at FROM users ORDER BY created_at DESC";
  const result = await db.query(query);
  return result.rows;
};

module.exports = {
  createUser,
  authenticateUser,
  getUserById,
  updateUser,
  getAllUsers,
};
