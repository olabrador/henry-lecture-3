const express = require("express");
const router = express.Router();
const paymentController = require("../controllers/paymentController");

router.post("/", paymentController.processPayment);
router.get("/:id", paymentController.getPayment);
router.get("/user/:userId", paymentController.getUserPayments);

module.exports = router;
