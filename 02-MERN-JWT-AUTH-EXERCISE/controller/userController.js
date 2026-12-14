const mongoose = require("mongoose");
const userService = require("../service/userServices");

const validateId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error("Invalid user id");
    error.statusCode = 400;
    throw error;
  }
};

const getUsers = async (_req, res, next) => {
  try {
    const users = await userService.getUsers();
    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      count: users.length,
      data: users
    });
  } catch (error) {
    next(error);
  }
};

const getUser = async (req, res, next) => {
  try {
    validateId(req.params.id);
    const user = await userService.getUser(req.params.id);
    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: user
    });
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    validateId(req.params.id);
    if (!req.body || Object.keys(req.body).length === 0) {
      const error = new Error("No fields provided to update");
      error.statusCode = 400;
      throw error;
    }
    if (Object.prototype.hasOwnProperty.call(req.body, "role") && req.user.role !== "ADMIN") {
      const error = new Error("Only ADMIN can change a role");
      error.statusCode = 403;
      throw error;
    }
    const user = await userService.updateUser(req.params.id, req.body);
    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: user
    });
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    validateId(req.params.id);
    const user = await userService.deleteUser(req.params.id);
    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({
      success: true,
      message: "User deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getUsers, getUser, updateUser, deleteUser };
