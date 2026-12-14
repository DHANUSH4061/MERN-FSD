const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
    validate: {
      validator: (value) => value.trim().length > 0,
      message: "Name must not be empty"
    }
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format"]
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: [8, "Password must be at least 8 characters"],
    validate: [
      { validator: (value) => /[A-Z]/.test(value), message: "Password must contain an uppercase letter" },
      { validator: (value) => /[a-z]/.test(value), message: "Password must contain a lowercase letter" },
      { validator: (value) => /[^A-Za-z0-9]/.test(value), message: "Password must contain a special character" }
    ],
    select: false
  },
  age: {
    type: Number,
    required: [true, "Age is required"],
    min: [18, "Age must be 18 or above"]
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

userSchema.methods.comparePassword = function (plainPassword) {
  return bcrypt.compare(plainPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
