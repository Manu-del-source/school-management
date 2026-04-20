const { initDB } = require("../db");

// @desc    Get all users (Staff only for admin)
// @route   GET /api/users
// @access  Private/Admin
exports.getUsers = async (req, res) => {
  try {
    const db = await initDB();
    // Filter out passwords and return all users
    const users = db.data.users.map(({ password, ...user }) => user);
    res.status(200).json({ success: true, count: users.length, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get staff only
// @route   GET /api/users/staff
// @access  Private/Admin
exports.getStaff = async (req, res) => {
  try {
    const db = await initDB();
    const staff = db.data.users
      .filter(u => u.role === 'teacher' || u.role === 'admin')
      .map(({ password, ...user }) => user);
    res.status(200).json({ success: true, count: staff.length, data: staff });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/Admin
exports.deleteUser = async (req, res) => {
  try {
    const db = await initDB();
    const index = db.data.users.findIndex(u => u.id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    db.data.users.splice(index, 1);
    await db.write();

    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
