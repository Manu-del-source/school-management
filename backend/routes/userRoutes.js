const express = require("express");
const router = express.Router();
const { getUsers, getStaff, deleteUser } = require("../controllers/userController");
const { protect, authorize } = require("../middleware/authMiddleware");

// All routes here require admin access
router.use(protect);
router.use(authorize('admin'));

router.get("/", getUsers);
router.get("/staff", getStaff);
router.delete("/:id", deleteUser);

module.exports = router;
