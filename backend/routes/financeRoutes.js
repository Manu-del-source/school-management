const express = require("express");
const router = express.Router();
const { getFinanceOverview, getAdminTransactions } = require("../controllers/financeController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.use(protect);
router.use(authorize('admin'));

router.get("/overview", getFinanceOverview);
router.get("/transactions", getAdminTransactions);

module.exports = router;
