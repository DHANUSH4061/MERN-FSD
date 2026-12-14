const User = require("../model/userSchema");

const allowedFields = ["name", "email", "age", "password", "role"];
const selectUserFields = (data) => {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    const error = new Error("Request body must be a JSON object");
    error.statusCode = 400;
    throw error;
  }

  return Object.fromEntries(
    Object.entries(data).filter(([field]) => allowedFields.includes(field))
  );
};

const createUser = (data) => User.create(selectUserFields(data));

const getUsers = () => User.find().select("_id name email age role");

const getUser = (id) => User.findById(id).select("_id name email age role");

const updateUser = async (id, data) => {
  const fields = selectUserFields(data);
  if (Object.keys(fields).length === 0) {
    const error = new Error("Request body must contain a field to update");
    error.statusCode = 400;
    throw error;
  }

  const user = await User.findById(id).select("+password");
  if (!user) {
    return null;
  }

  Object.assign(user, fields);
  return user.save();
};

const deleteUser = (id) => User.findByIdAndDelete(id);

module.exports = { createUser, getUsers, getUser, updateUser, deleteUser };