const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");

const protect = async (req, res, next) => {
  try {
    const token = req.cookies?.token;
    if (!token) {
      const error = new Error("Not authorized, please login");
      error.statusCode = 401;
      throw error;
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      if (error.name === "TokenExpiredError") {
        error.statusCode = 401;
        error.message = "Token expired, please login again";
      } else {
        error.statusCode = 401;
        error.message = "Invalid token";
      }
      throw error;
    }

    const user = await User.findById(decoded.id);
    if (!user) {
      const error = new Error("User no longer exists");
      error.statusCode = 401;
      throw error;
    }
    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

const authorizeRoles = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    const role = roles.includes("USER") ? "USER" : "ADMIN";
    const error = new Error(`Access denied: ${role} role required`);
    error.statusCode = 403;
    return next(error);
  }
  next();
};

const ownProfileOrAdmin = (req, res, next) => {
  if (req.user.role === "ADMIN" || String(req.user._id) === String(req.params.id)) {
    return next();
  }
  const error = new Error("Access denied: you can only access your own profile");
  error.statusCode = 403;
  next(error);
};

module.exports = { protect, authorizeRoles, ownProfileOrAdmin };
