const mongoose = require("mongoose");
const requestService = require("../service/requestServices");

const EDITABLE_FIELDS = ["loanType", "amount", "tenureMonths", "purpose"];

const validateRequestId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error("Invalid request id");
    error.statusCode = 400;
    throw error;
  }
};

const findOrThrow = async (id) => {
  const request = await requestService.getRequestForChange(id);
  if (!request) {
    const error = new Error("Request not found");
    error.statusCode = 404;
    throw error;
  }
  return request;
};

const requireOwner = (request, user) => {
  if (!request.user.equals(user._id)) {
    const error = new Error("Access denied: only the owner can edit or cancel this request");
    error.statusCode = 403;
    throw error;
  }
};

const requirePending = (request) => {
  if (request.status !== "PENDING") {
    const error = new Error(`Request is already ${request.status} and cannot be changed`);
    error.statusCode = 409;
    throw error;
  }
};

const createRequest = async (req, res, next) => {
  try {
    const request = await requestService.createRequest(req.user._id, req.body || {});
    res.status(201).json({
      success: true,
      message: "Request created successfully",
      data: request
    });
  } catch (error) {
    next(error);
  }
};

const getMyRequests = async (req, res, next) => {
  try {
    const requests = await requestService.getMyRequests(req.user._id);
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

const getAllRequests = async (_req, res, next) => {
  try {
    const requests = await requestService.getAllRequests();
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

const getRequest = async (req, res, next) => {
  try {
    validateRequestId(req.params.id);
    const request = await requestService.getRequest(req.params.id);
    if (!request) {
      const error = new Error("Request not found");
      error.statusCode = 404;
      throw error;
    }
    if (req.user.role !== "ADMIN" && String(request.user?._id) !== String(req.user._id)) {
      const error = new Error("Access denied: you can only access your own requests");
      error.statusCode = 403;
      throw error;
    }
    res.status(200).json({
      success: true,
      message: "Request fetched successfully",
      data: request
    });
  } catch (error) {
    next(error);
  }
};

const updateRequest = async (req, res, next) => {
  try {
    validateRequestId(req.params.id);
    const request = await findOrThrow(req.params.id);
    requireOwner(request, req.user);
    requirePending(request);

    const body = req.body || {};
    const keys = Object.keys(body);
    if (keys.length === 0) {
      const error = new Error("No fields provided to update");
      error.statusCode = 400;
      throw error;
    }
    if (keys.some((key) => !EDITABLE_FIELDS.includes(key))) {
      const error = new Error("Only loanType, amount, tenureMonths and purpose can be edited");
      error.statusCode = 400;
      throw error;
    }

    Object.assign(request, body);
    await request.save();
    res.status(200).json({
      success: true,
      message: "Request updated successfully",
      data: request
    });
  } catch (error) {
    next(error);
  }
};

const cancelRequest = async (req, res, next) => {
  try {
    validateRequestId(req.params.id);
    const request = await findOrThrow(req.params.id);
    requireOwner(request, req.user);
    requirePending(request);

    request.status = "CANCELLED";
    await request.save();
    res.status(200).json({
      success: true,
      message: "Request cancelled successfully",
      data: request
    });
  } catch (error) {
    next(error);
  }
};

const decideRequest = async (req, res, next) => {
  try {
    validateRequestId(req.params.id);
    const request = await findOrThrow(req.params.id);
    requirePending(request);

    const { status, remarks } = req.body || {};
    if (!["APPROVED", "REJECTED"].includes(status)) {
      const error = new Error("Status must be APPROVED or REJECTED");
      error.statusCode = 400;
      throw error;
    }
    if (status === "REJECTED" && (!remarks || !String(remarks).trim())) {
      const error = new Error("Remarks are required when rejecting a request");
      error.statusCode = 400;
      throw error;
    }

    request.status = status;
    request.reviewedBy = req.user._id;
    request.reviewedAt = new Date();
    if (remarks !== undefined) request.remarks = remarks;
    await request.save();
    res.status(200).json({
      success: true,
      message: status === "APPROVED"
        ? "Request approved successfully"
        : "Request rejected successfully",
      data: request
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRequest,
  getMyRequests,
  getAllRequests,
  getRequest,
  updateRequest,
  cancelRequest,
  decideRequest
};
