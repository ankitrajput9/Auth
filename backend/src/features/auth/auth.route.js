const express = require('express');
const { registerController, verifyEmailController, loginController } = require('./auth.controller');
const authMiddleware = require('../../middleware/auth.middleware');

const router = express.Router()

router.post("/register",registerController)
router.post("/login",loginController)
router.get("/verify-email",verifyEmailController)



module.exports = router