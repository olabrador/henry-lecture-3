// Simple in-memory idempotency store for testing/dev.
// In production, replace with a shared, durable store (e.g., Redis/DB).

const store = new Map();

function stableStringify(value) {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map((v) => stableStringify(v)).join(",")}]`;
  }
  const keys = Object.keys(value).sort();
  const entries = keys.map((k) => `"${k}":${stableStringify(value[k])}`);
  return `{${entries.join(",")}}`;
}

function get(key) {
  return store.get(key);
}

function set(key, record) {
  store.set(key, record);
}

module.exports = { get, set, stableStringify };


