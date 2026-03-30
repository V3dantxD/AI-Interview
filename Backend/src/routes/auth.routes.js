const express = require("express");
const { authUser } = require("../middlewares/auth.middleware");
const authController = require("../controllers/auth.controller");
const router = express.Router();

router.post("/register", authController.registerUser);

router.post("/login", authController.loginUser);

router.get("/logout", authController.logoutUser);

router.get("/get-me", authUser, authController.getMe);

module.exports = router;
