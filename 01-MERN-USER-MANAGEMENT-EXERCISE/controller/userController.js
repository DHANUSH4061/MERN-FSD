const userService = require("../service/userServices");
const mongoose = require("mongoose");

const validateId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error("Invalid user id");
    error.statusCode = 400;
    throw error;
  }
};

const notFound = (res) => res.status(404).json({
  success: false,
  message: "User not found"
});

const createUser = async (req, res, next) => {
  try {
    const user = await userService.createUser(req.body);
    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user
    });
  } catch (error) {
    next(error);
  }
};

const getUsers = async (_req, res, next) => {
  try {
    const users = await userService.getUsers();
    res.status(200).json({
      success: true,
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
    if (!user) return notFound(res);
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    validateId(req.params.id);
    if (!req.body || Object.keys(req.body).length === 0) {
      const error = new Error("Request body must not be empty");
      error.statusCode = 400;
      throw error;
    }
    const user = await userService.updateUser(req.params.id, req.body);
    if (!user) return notFound(res);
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
    if (!user) return notFound(res);
    res.status(200).json({
      success: true,
      message: "User deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createUser, getUsers, getUser, updateUser, deleteUser };
