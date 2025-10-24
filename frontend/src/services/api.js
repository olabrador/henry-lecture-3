import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "http://localhost";

const userApi = axios.create({
  baseURL: `${API_BASE_URL}:3002/api`,
});

const paymentApi = axios.create({
  baseURL: `${API_BASE_URL}:3001/api`,
});

const transactionApi = axios.create({
  baseURL: `${API_BASE_URL}:3003/api`,
});

const notificationApi = axios.create({
  baseURL: `${API_BASE_URL}:3004/api`,
});

// User API
export const registerUser = (userData) =>
  userApi.post("/users/register", userData);
export const loginUser = (credentials) =>
  userApi.post("/users/login", credentials);
export const getUser = (userId) => userApi.get(`/users/${userId}`);
export const updateUser = (userId, updates) =>
  userApi.put(`/users/${userId}`, updates);

// Payment API
export const processPayment = (paymentData) =>
  paymentApi.post("/payments", paymentData);
export const getPayment = (paymentId) =>
  paymentApi.get(`/payments/${paymentId}`);
export const getUserPayments = (userId) =>
  paymentApi.get(`/payments/user/${userId}`);

// Transaction API
export const getUserTransactions = (userId) =>
  transactionApi.get(`/transactions/user/${userId}`);
export const getAllTransactions = () => transactionApi.get("/transactions");
export const getTransaction = (transactionId) =>
  transactionApi.get(`/transactions/${transactionId}`);

// Notification API
export const getUserNotifications = (userId, unreadOnly = false) =>
  notificationApi.get(`/notifications/user/${userId}`, {
    params: { unreadOnly },
  });
export const markNotificationAsRead = (notificationId) =>
  notificationApi.put(`/notifications/${notificationId}/read`);
export const deleteNotification = (notificationId) =>
  notificationApi.delete(`/notifications/${notificationId}`);
