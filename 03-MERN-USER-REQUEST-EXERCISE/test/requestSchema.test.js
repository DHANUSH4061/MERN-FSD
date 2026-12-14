const assert = require("node:assert/strict");
const test = require("node:test");
const Request = require("../model/requestSchema");
const mongoose = require("mongoose");

const validRequest = () => new Request({
  user: new mongoose.Types.ObjectId(),
  loanType: "HOME",
  amount: 250000,
  tenureMonths: 120,
  purpose: "Purchase of a family home"
});

test("valid request defaults to PENDING and references User", () => {
  const request = validRequest();
  assert.equal(request.status, "PENDING");
  assert.equal(requestSchemaPath("user").options.ref, "User");
  assert.equal(requestSchemaPath("reviewedBy").options.ref, "User");
});

test("request validation rejects invalid loan type and fractional tenure", async () => {
  const request = validRequest();
  request.loanType = "CAR";
  request.tenureMonths = 12.5;

  await assert.rejects(request.validate(), (error) => {
    assert.ok(error.errors.loanType);
    assert.ok(error.errors.tenureMonths);
    return true;
  });
});

test("request purpose is trimmed and constrained to 10 through 200 characters", async () => {
  const request = validRequest();
  request.purpose = "   Short   ";

  await assert.rejects(request.validate(), (error) => {
    assert.ok(error.errors.purpose);
    return true;
  });
});

function requestSchemaPath(field) {
  return Request.schema.path(field);
}
