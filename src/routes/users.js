const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const userController = require("../controllers/userController");

// Публічні ендпоїнти
router.get("/", userController.getUsers);

// Приватні ендпоїнти
router.get("/profile", authMiddleware, userController.getCurrentUser);
router.put("/avatar", authMiddleware, userController.updateAvatar);
router.put("/", authMiddleware, userController.updateUser);

// Публічні ендпоїнти
router.get("/:id", userController.getUserById);

module.exports = router;
