const User = require("../model/userSchema");

const registerUser = async (data) => {
  const safeData = {
    name: data.name,
    email: data.email,
    password: data.password,
    age: data.age
  };
  return User.create(safeData);
};

const loginUser = async (email, password) => {
  const user = await User.findOne({ email: String(email).toLowerCase() }).select("+password");
  if (!user) {
    const error = new Error("User not found with this email");
    error.statusCode = 404;
    throw error;
  }
  if (!(await user.comparePassword(password))) {
    const error = new Error("Incorrect password");
    error.statusCode = 401;
    throw error;
  }
  return user;
};

module.exports = { registerUser, loginUser };
