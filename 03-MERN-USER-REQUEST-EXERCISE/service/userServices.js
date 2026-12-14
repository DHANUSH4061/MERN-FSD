const User = require("../model/userSchema");
const Request = require("../model/requestSchema");

const publicFields = "_id name email age role";

const getUsers = () => User.find().select(publicFields);
const getUser = (id) => User.findById(id).select(publicFields);

const deleteUserWithRequests = async (id) => {
  const user = await User.findById(id);
  if (!user) return null;

  const result = await Request.deleteMany({ user: id });
  await User.findByIdAndDelete(id);
  return { deletedRequests: result.deletedCount };
};

module.exports = { getUsers, getUser, deleteUserWithRequests };
