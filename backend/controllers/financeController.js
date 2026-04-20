const { initDB } = require("../db");

// @desc    Get global financial overview
// @route   GET /api/finance/overview
// @access  Private (Admin)
exports.getFinanceOverview = async (req, res) => {
  try {
    const db = await initDB();
    const transactions = db.data.transactions || [];
    const users = db.data.users || [];
    
    // Calculate Total Revenue (All Paid Transactions)
    const totalRevenue = transactions
      .filter(t => t.status === 'Paid')
      .reduce((sum, t) => sum + t.amount, 0);

    // Calculate Outstanding Fees
    // Mocking: Each student is expected to pay 50,000 KSh
    const students = users.filter(u => u.role === 'student');
    const totalExpected = students.length * 50000;
    const outstanding = totalExpected - totalRevenue;

    // Collection Rate
    const collectionRate = totalExpected > 0 ? Math.round((totalRevenue / totalExpected) * 100) : 0;

    res.status(200).json({
      success: true,
      data: {
        totalRevenue,
        outstanding,
        collectionRate,
        transactionCount: transactions.length,
        studentCount: students.length
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all transactions for the table
// @route   GET /api/finance/transactions
// @access  Private (Admin)
exports.getAdminTransactions = async (req, res) => {
  try {
    const db = await initDB();
    // Return all transactions sorted by newest first
    const transactions = [...(db.data.transactions || [])].reverse();
    
    res.status(200).json({
      success: true,
      count: transactions.length,
      data: transactions
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
