const Customer = require("../models/customer");

exports.updateTransaction = async (req, res) => {
  try {
    const { id, transactionId } = req.params;
    const { amount, type } = req.body;

    const customer = await Customer.findById(id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });

    const transaction = customer.transactions.id(transactionId);
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });

    transaction.amount = amount;
    transaction.type = type;

    await customer.save();
    res.json(customer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getSingleCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }
    res.json(customer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* Create Customer */
exports.createCustomer = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name required" });
    }

    const customer = new Customer({ name });
    await customer.save();

    res.status(201).json(customer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* Get All Customers */
exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find();
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* Add Transaction */
exports.addTransaction = async (req, res) => {
  try {
    const { type, amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    customer.transactions.push({ type, amount });
    await customer.save();

    res.json(customer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* Delete Transaction */
exports.deleteTransaction = async (req, res) => {
  try {
    const { customerId, transactionId } = req.params;

    const customer = await Customer.findById(customerId);

    customer.transactions = customer.transactions.filter(
      (t) => t._id.toString() !== transactionId
    );

    await customer.save();
    res.json(customer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};