const authService = require("../service/authServices");
const generateToken = require("../utils/generateToken");
const { cookieOptions } = require("../utils/cookieOptions");

const register = async (req, res, next) => {
  try {
    const user = await authService.registerUser(req.body);
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      const error = new Error("Email and password are required");
      error.statusCode = 400;
      throw error;
    }
    const user = await authService.loginUser(email, password);
    const token = generateToken(user._id);
    res.cookie("token", token, cookieOptions());
    res.status(200).json({
      success: true,
      message: "Login successful",
      data: user.toJSON()
    });
  } catch (error) {
    next(error);
  }
};

const logout = (req, res) => {
  const options = { ...cookieOptions() };
  delete options.maxAge;
  res.clearCookie("token", options);
  res.status(200).json({
    success: true,
    message: "Logged out successfully"
  });
};

const me = (req, res) => {
  res.status(200).json({
    success: true,
    data: req.user
  });
};

module.exports = { register, login, logout, me };
