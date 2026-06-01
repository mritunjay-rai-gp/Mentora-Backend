const express = require('express')
const router = express.Router();
const {auth} = require('../middlewares/auth');
const {bookSession,getMyBookings} = require('../controllers/bookingController');
router.post("/bookSession/:sessionId",auth,bookSession);
router.get("/my-bookings",auth,getMyBookings);
module.exports = router;