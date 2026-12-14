const express = require("express");
const userController = require("../controller/userController");
const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, authorizeRoles("ADMIN"), userController.getUsers);
router.get("/:id/requests", protect, authorizeRoles("ADMIN"), userController.getUserRequests);

router.route("/:id")
  .get(protect, authorizeRoles("ADMIN"), userController.getUser)
  .delete(protect, authorizeRoles("ADMIN"), userController.deleteUser);

module.exports = router;
