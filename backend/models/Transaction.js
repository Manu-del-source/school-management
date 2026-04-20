const mongoose = require("mongoose");

const TransactionSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required: true,
  },
  invoiceId: {
    type: String,
    required: true,
    unique: true,
  },
  type: {
    type: String,
    enum: ["Tuition Fee", "Lab Fee", "Library Fee", "Other"],
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ["Paid", "Pending", "Overdue"],
    default: "Pending",
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Transaction", TransactionSchema);
