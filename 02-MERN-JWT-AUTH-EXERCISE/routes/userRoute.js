const express = require("express");
const userController = require("../controller/userController");
const {
  protect,
  authorizeRoles,
  ownProfileOrAdmin
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, authorizeRoles("ADMIN"), userController.getUsers);

router.route("/:id")
  .get(protect, ownProfileOrAdmin, userController.getUser)
  .patch(protect, ownProfileOrAdmin, userController.updateUser)
  .delete(protect, authorizeRoles("ADMIN"), userController.deleteUser);

module.exports = router;
