const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const wasteReportRoutes = require("./routes/wasteReportRoutes");

const app = express();

app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:5173",
    })
);

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Smart Waste Management API is running!");
});

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend server is healthy!",
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/reports", wasteReportRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();