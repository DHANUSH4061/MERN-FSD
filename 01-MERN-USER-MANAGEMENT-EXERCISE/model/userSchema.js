const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    validate: {
      validator: (value) => value.trim().length > 0,
      message: "Name must not be empty"
    }
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format"]
  },
  age: {
    type: Number,
    required: true,
    min: [18, "Age must be 18 or above"]
  },
  password: {
    type: String,
    required: true,
    minlength: [8, "Password must be at least 8 characters"],
    validate: [
      {
        validator: (value) => /[A-Z]/.test(value),
        message: "Password must contain an uppercase letter"
      },
      {
        validator: (value) => /[a-z]/.test(value),
        message: "Password must contain a lowercase letter"
      },
      {
        validator: (value) => /[^A-Za-z0-9]/.test(value),
        message: "Password must contain a special character"
      }
    ],
    select: false
  },
  role: {
    type: String,
    enum: ["USER", "ADMIN"],
    default: "USER"
  }
}, {
  timestamps: true,
  toJSON: {
    transform(_document, result) {
      delete result.password;
      return result;
    }
  }
});

userSchema.pre("save", async function () {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 12);
  }
});

module.exports = mongoose.model("User", userSchema);