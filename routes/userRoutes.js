const express = require('express');
const router = express.Router();
const{registerUser,loginUser,logoutUser,verifyOtp}= require('../controllers/authController');
const {auth}= require('../middlewares/auth');
router.post("/registerUser",registerUser)
router.post("/loginUser",loginUser)
router.post("/logoutUser",logoutUser)
router.post("/verifyOtp",verifyOtp)
module.exports = router;
