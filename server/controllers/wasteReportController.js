const WasteReport = require("../models/WasteReport");

const VALID_TYPES = ["Household", "Plastic", "Construction", "Other"];

// CREATE REPORT (any logged-in user)
const createReport = async (req, res) => {
    try {
        const { area, landmark, description, wasteType } = req.body;

        if (!area || !landmark || !description || !wasteType) {
            return res.status(400).json({
                message: "Please fill in all required fields.",
            });
        }

        if (description.trim().length < 10) {
            return res.status(400).json({
                message: "Description must contain at least 10 characters.",
            });
        }

        if (!VALID_TYPES.includes(wasteType)) {
            return res.status(400).json({
                message: "Invalid waste type.",
            });
        }

        const report = await WasteReport.create({
            area,
            landmark,
            description,
            wasteType,
            reportedBy: req.user._id,
        });

        res.status(201).json({
            message: "Waste report created successfully!",
            report,
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to create waste report.",
            error: error.message,
        });
    }
};

// GET REPORTS (user = own reports, admin = all reports)
const getReports = async (req, res) => {
    try {
        const filter =
            req.user.role === "admin" ? {} : { reportedBy: req.user._id };

        const reports = await WasteReport.find(filter)
            .populate("reportedBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: reports.length,
            reports,
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch reports.",
            error: error.message,
        });
    }
};

// UPDATE OWN REPORT (only while status is Reported)
const updateReport = async (req, res) => {
    try {
        const report = await WasteReport.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                message: "Waste report not found.",
            });
        }

        if (report.reportedBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You cannot edit another user's report.",
            });
        }

        if (report.status !== "Reported") {
            return res.status(400).json({
                message: "Only reports with Reported status can be edited.",
            });
        }

        const { area, landmark, description, wasteType } = req.body;

        if (area !== undefined) report.area = area;
        if (landmark !== undefined) report.landmark = landmark;

        if (description !== undefined) {
            if (description.trim().length < 10) {
                return res.status(400).json({
                    message: "Description must contain at least 10 characters.",
                });
            }
            report.description = description;
        }

        if (wasteType !== undefined) {
            if (!VALID_TYPES.includes(wasteType)) {
                return res.status(400).json({
                    message: "Invalid waste type.",
                });
            }
            report.wasteType = wasteType;
        }

        await report.save();

        res.status(200).json({
            message: "Waste report updated successfully!",
            report,
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to update waste report.",
            error: error.message,
        });
    }
};

// UPDATE STATUS (admin only): Reported -> In Progress -> Collected
const updateReportStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Reported", "In Progress", "Collected"].includes(status)) {
            return res.status(400).json({
                message: "Invalid report status.",
            });
        }

        const report = await WasteReport.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                message: "Waste report not found.",
            });
        }

        const nextStatus = {
            Reported: "In Progress",
            "In Progress": "Collected",
            Collected: null,
        };

        if (nextStatus[report.status] !== status) {
            return res.status(400).json({
                message: "Invalid status transition.",
            });
        }

        report.status = status;
        await report.save();

        res.status(200).json({
            message: "Report status updated successfully!",
            report,
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to update report status.",
            error: error.message,
        });
    }
};

// DELETE REPORT (user: own + Reported only, admin: any)
const deleteReport = async (req, res) => {
    try {
        const report = await WasteReport.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                message: "Waste report not found.",
            });
        }

        if (req.user.role !== "admin") {
            if (report.reportedBy.toString() !== req.user._id.toString()) {
                return res.status(403).json({
                    message: "You cannot delete another user's report.",
                });
            }

            if (report.status !== "Reported") {
                return res.status(400).json({
                    message: "Only reports with Reported status can be deleted.",
                });
            }
        }

        await report.deleteOne();

        res.status(200).json({
            message: "Waste report deleted successfully!",
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete waste report.",
            error: error.message,
        });
    }
};

module.exports = {
    createReport,
    getReports,
    updateReport,
    updateReportStatus,
    deleteReport,
};