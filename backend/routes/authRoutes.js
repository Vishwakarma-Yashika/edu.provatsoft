const express = require("express");

const router = express.Router();

const authController = require("../controllers/authController");

const {
    authenticateToken
} = require("../middleware/authMiddleware");

// REGISTER
router.post("/register", authController.register);


// LOGIN
router.post("/login", authController.login);


// SEND OTP
router.post("/send-otp", authController.sendOtp);

router.post("/verify-otp", authController.verifyOtp);
router.post("/reset-password", authController.resetPassword);

router.post(
    "/change-password",
    authenticateToken,
    authController.changePassword
);

module.exports = router;