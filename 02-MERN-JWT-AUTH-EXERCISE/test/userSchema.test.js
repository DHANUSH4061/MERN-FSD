const assert = require("node:assert/strict");
const test = require("node:test");
const User = require("../model/userSchema");

test("schema requires the five user fields", async () => {
  await assert.rejects(new User().validate(), (error) => {
    assert.ok(error.errors.name);
    assert.ok(error.errors.email);
    assert.ok(error.errors.password);
    assert.ok(error.errors.age);
    return true;
  });
});

test("password rules apply before hashing", async () => {
  const user = new User({
    name: "Test User",
    email: "test@example.com",
    password: "weak",
    age: 24
  });
  await assert.rejects(user.validate());
});

test("USER is the default role and password is omitted from JSON", () => {
  const user = new User({
    name: "Test User",
    email: "test@example.com",
    password: "Secure@123",
    age: 24
  });
  assert.equal(user.role, "USER");
  assert.equal(Object.hasOwn(user.toJSON(), "password"), false);
});
