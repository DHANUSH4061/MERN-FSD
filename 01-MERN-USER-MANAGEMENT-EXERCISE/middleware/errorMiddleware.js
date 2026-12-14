const errorMiddleware = (error, _req, res, _next) => {
  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Email already exists"
    });
  }

  if (error.statusCode === 400) {
    return res.status(400).json({
      success: false,
      message: error.message,
      ...(error.errors ? { errors: error.errors } : {})
    });
  }

  if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: Object.values(error.errors).map((item) => item.message)
    });
  }

  if (error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid user id"
    });
  }

  console.error(error);
  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
};

module.exports = errorMiddleware;
