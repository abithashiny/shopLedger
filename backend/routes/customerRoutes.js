const express = require("express");
const router = express.Router();

const {
  createCustomer,
  getCustomers,
  addTransaction,
  deleteTransaction,
  getSingleCustomer,
  updateTransaction,
} = require("../controllers/customerController");

router.post("/", createCustomer);
router.get("/", getCustomers);
router.post("/:id/transactions", addTransaction);
router.delete("/:customerId/transactions/:transactionId", deleteTransaction);
router.get("/:id", getSingleCustomer);
router.put("/:id/transactions/:transactionId", updateTransaction);

module.exports = router;