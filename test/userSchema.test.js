const assert = require("node:assert/strict");
const test = require("node:test");
const User = require("../01-MERN-USER-MANAGEMENT-EXERCISE/model/userSchema");

test("user schema requires name, email, and password", async () => {
  const validation = new User().validate();
  await assert.rejects(validation, (error) => {
    assert.deepEqual(
      Object.keys(error.errors).sort(),
      ["age", "email", "name", "password"]
    );
    return true;
  });
});

test("user JSON never includes the stored password", () => {
  const user = new User({
    name: "Alex Doe",
    email: "alex@example.com",
    password: "password123"
  });

  assert.equal(Object.hasOwn(user.toJSON(), "password"), false);
});

test("user role is restricted to the supported values", async () => {
  const user = new User({
    name: "Alex Doe",
    email: "alex@example.com",
    password: "password123",
    role: "owner"
  });

  await assert.rejects(user.validate(), (error) => {
    assert.equal(error.errors.role.kind, "enum");
    return true;
  });
});
