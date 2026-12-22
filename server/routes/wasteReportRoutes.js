const express = require("express");
const router = express.Router();

const {
    createReport,
    getReports,
    updateReport,
    updateReportStatus,
    deleteReport,
} = require("../controllers/wasteReportController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

router.use(protect);

router.post("/", createReport);
router.get("/", getReports);
router.put("/:id", updateReport);
router.patch("/:id/status", adminOnly, updateReportStatus);
router.delete("/:id", deleteReport);

module.exports = router;