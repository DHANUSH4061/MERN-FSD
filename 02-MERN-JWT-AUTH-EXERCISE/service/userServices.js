const User = require("../model/userSchema");

const publicFields = "_id name email age role";

const getUsers = () => User.find().select(publicFields);
const getUser = (id) => User.findById(id).select(publicFields);

const updateUser = async (id, data) => {
  const user = await User.findById(id).select("+password");
  if (!user) return null;

  const allowed = ["name", "email", "password", "age", "role"];
  Object.entries(data).forEach(([key, value]) => {
    if (allowed.includes(key)) user[key] = value;
  });
  await user.save();
  return User.findById(id).select(publicFields);
};

const deleteUser = (id) => User.findByIdAndDelete(id);

module.exports = { getUsers, getUser, updateUser, deleteUser };
