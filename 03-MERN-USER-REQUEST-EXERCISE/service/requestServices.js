const Request = require("../model/requestSchema");

const USER_FIELDS = "name email role";
const REVIEWER_FIELDS = "name email";

const createRequest = (userId, data) => Request.create({
  user: userId,
  loanType: data.loanType,
  amount: data.amount,
  tenureMonths: data.tenureMonths,
  purpose: data.purpose
});

const getMyRequests = (userId) => Request.find({ user: userId });

const getAllRequests = () => Request.find()
  .populate("user", USER_FIELDS)
  .populate("reviewedBy", REVIEWER_FIELDS);

const getRequest = (id) => Request.findById(id)
  .populate("user", USER_FIELDS)
  .populate("reviewedBy", REVIEWER_FIELDS);

const getRequestForChange = (id) => Request.findById(id);

const getRequestsForUser = (userId) => Request.find({ user: userId });

const deleteRequestsForUser = async (userId) => {
  const result = await Request.deleteMany({ user: userId });
  return result.deletedCount;
};

module.exports = {
  createRequest,
  getMyRequests,
  getAllRequests,
  getRequest,
  getRequestForChange,
  getRequestsForUser,
  deleteRequestsForUser
};
