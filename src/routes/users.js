const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const userController = require("../controllers/userController");

// Публічні ендпоїнти
router.get("/", userController.getUsers);
router.get("/:id", userController.getUserById);

// Приватні ендпоїнти
router.get("/me", authMiddleware, userController.getCurrentUser);
router.put("/avatar", authMiddleware, userController.updateAvatar);
router.put("/", authMiddleware, userController.updateUser);

module.exports = router;
