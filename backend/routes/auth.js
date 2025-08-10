const express = require("express");
const router = express.Router();
const { register, login, getMe } = require("../controllers/authController");
const auth = require("../middleware/auth");

// @route   POST /auth/register
// @desc    Register user
// @access  Public
router.post("/register", register);

// @route   POST /auth/login
// @desc    Login user
// @access  Public
router.post("/login", login);

// @route   GET /auth/me
// @desc    Get current user
// @access  Private
router.get("/me", auth, getMe);

module.exports = router; 