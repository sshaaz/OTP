//routes/authroutes.js
const express = require('express');
const { register, forgotpassword, verifyotp, resetPassword, login } = require('../Controllers/UserCtrl');
const router = express.Router();



//REGISTER
router.post('/register', register);

//SEND OTP
router.post('/forgot-password', forgotpassword);

//VERIFY OTP
router.post('/verify-otp', verifyotp);

//REST PASSWORD AFTER OTP VERIFIED
router.post('/reset-password', resetPassword);

//LOGIN
router.post('/login', login);

module.exports = router;
