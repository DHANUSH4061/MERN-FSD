const errorMiddleware = (error, _req, res, _next) => {
  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Email already exists"
    });
  }

  if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: Object.values(error.errors).map((item) => item.message)
    });
  }

  if (error.name === "CastError" || error.statusCode === 400) {
    return res.status(400).json({
      success: false,
      message: error.statusCode === 400 ? error.message : "Invalid user id",
      ...(error.errors ? { errors: error.errors } : {})
    });
  }

  if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
    return res.status(401).json({
      success: false,
      message: error.name === "TokenExpiredError"
        ? "Token expired, please login again"
        : "Invalid token"
    });
  }

  if (error.statusCode) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message
    });
  }

  console.error(error);
  return res.status(500).json({
    success: false,
    message: "Internal server error"
  });
};

module.exports = errorMiddleware;
