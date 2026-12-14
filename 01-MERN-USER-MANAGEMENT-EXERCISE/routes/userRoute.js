const express = require("express");
const userController = require("../controller/userController");

const router = express.Router();

router.route("/")
  .post(userController.createUser)
  .get(userController.getUsers);

router.route("/:id")
  .get(userController.getUser)
  .put(userController.updateUser)
  .patch(userController.updateUser)
  .delete(userController.deleteUser);

module.exports = router;