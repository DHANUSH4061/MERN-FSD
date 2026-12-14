const mongoose = require("mongoose");
const userService = require("../service/userServices");
const requestService = require("../service/requestServices");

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

const getUserRequests = async (req, res, next) => {
  try {
    validateId(req.params.id);
    const user = await userService.getUser(req.params.id);
    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }
    const requests = await requestService.getRequestsForUser(req.params.id);
    res.status(200).json({
      success: true,
      message: "Requests fetched successfully",
      count: requests.length,
      data: requests
    });
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    validateId(req.params.id);
    const existing = await userService.getUser(req.params.id);
    if (!existing) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }
    if (existing.role === "ADMIN") {
      const error = new Error("ADMIN account cannot be deleted");
      error.statusCode = 403;
      throw error;
    }
    const result = await userService.deleteUserWithRequests(req.params.id);
    res.status(200).json({
      success: true,
      message: "User and their requests deleted successfully",
      deletedRequests: result.deletedRequests
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getUsers, getUser, getUserRequests, deleteUser };
