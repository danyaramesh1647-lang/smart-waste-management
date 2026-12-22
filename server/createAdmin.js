const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();
const User = require("./models/User");
const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const email = "admin@swms.com";
    const existing = await User.findOne({ email });
    if (existing) {
      console.log("Admin already exists:", email);
    } else {
      const hashed = await bcrypt.hash("Admin@123", 12);
      await User.create({ name: "Admin", email, password: hashed, role: "admin" });
      console.log("Admin created: admin@swms.com / Admin@123");
    }
  } catch (error) {
    console.error("Failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};
createAdmin();
