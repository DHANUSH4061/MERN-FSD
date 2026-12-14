require("dotenv").config();
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const User = require("../model/userSchema");

const REQUIRED_VARS = [
  "MONGO_URI",
  "ADMIN_NAME",
  "ADMIN_EMAIL",
  "ADMIN_PASSWORD",
  "ADMIN_AGE"
];

const removeAdminPasswordFromEnv = () => {
  const envPath = path.resolve(__dirname, "..", ".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  fs.writeFileSync(
    envPath,
    lines.filter((line) => !/^ADMIN_PASSWORD\s*=/.test(line)).join("\n"),
    "utf8"
  );
};

const createAdmin = async () => {
  if (!process.env.MONGO_URI) {
    console.error("Missing environment variables: MONGO_URI");
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    const existingAdmin = await User.findOne({ role: "ADMIN" });
    if (existingAdmin) {
      console.log("An ADMIN already exists: " + existingAdmin.email);
      console.log("No new admin was created.");
      await mongoose.disconnect();
      process.exit(0);
    }

    const missing = REQUIRED_VARS.filter((key) => !process.env[key]);
    if (missing.length > 0) {
      console.error("Missing environment variables: " + missing.join(", "));
      await mongoose.disconnect();
      process.exit(1);
    }

    const admin = new User({
      name: process.env.ADMIN_NAME,
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      age: Number(process.env.ADMIN_AGE),
      role: "ADMIN"
    });
    await admin.save();
    console.log("Admin created successfully: " + admin.email);

    removeAdminPasswordFromEnv();
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    if (error.code === 11000) {
      console.error("This email already exists. Use another ADMIN_EMAIL,");
      console.error("or change that user's role to ADMIN in Compass.");
    } else if (error.name === "ValidationError") {
      console.error("Validation failed:");
      Object.values(error.errors).forEach((item) => {
        console.error(" - " + item.message);
      });
    } else {
      console.error("Failed to create admin: " + error.message);
    }
    await mongoose.disconnect();
    process.exit(1);
  }
};

createAdmin();
