const { initDB } = require("../db");

// @desc    Get student's transactions and balance
// @route   GET /api/transactions/my-balance
// @access  Private (Student)
exports.getMyBalance = async (req, res) => {
  try {
    const db = await initDB();
    const studentId = req.user.id;
    
    // Get all transactions for this student
    const transactions = db.data.transactions.filter(t => t.studentId === studentId);
    
    // Calculate total paid vs total due (mocking total due as 50000 KSh for this example)
    const totalDue = 50000;
    const totalPaid = transactions
      .filter(t => t.status === 'Paid')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const balance = totalDue - totalPaid;

    res.status(200).json({
      success: true,
      data: {
        totalDue,
        totalPaid,
        balance,
        transactions
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Record a new payment
// @route   POST /api/transactions/pay
// @access  Private (Student)
exports.makePayment = async (req, res) => {
  try {
    const db = await initDB();
    const { amount, type } = req.body;

    const newTransaction = {
      id: `TXN-${Date.now()}`,
      studentId: req.user.id,
      studentName: req.user.name,
      amount: Number(amount),
      type: type || "Tuition Fee",
      status: "Paid",
      date: new Date().toISOString().split('T')[0]
    };

    db.data.transactions.push(newTransaction);
    await db.write();

    res.status(201).json({
      success: true,
      data: newTransaction
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all transactions (Admin only)
// @route   GET /api/transactions/all
// @access  Private (Admin)
exports.getAllTransactions = async (req, res) => {
  try {
    const db = await initDB();
    res.status(200).json({
      success: true,
      count: db.data.transactions.length,
      data: db.data.transactions
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
