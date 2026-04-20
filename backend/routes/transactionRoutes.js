const express = require("express");
const router = express.Router();
const { getMyBalance, makePayment, getAllTransactions } = require("../controllers/transactionController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.use(protect);

router.get("/my-balance", getMyBalance);
router.post("/pay", makePayment);
router.get("/all", authorize('admin'), getAllTransactions);

module.exports = router;
