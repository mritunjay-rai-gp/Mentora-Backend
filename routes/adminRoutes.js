const express = require('express');
const router = express.Router();
const {approveMentor,getPendingMentors} = require ('../controllers/adminController');
const {auth} = require("../middlewares/auth");
router.post("/approve-mentor/:id",approveMentor);
router.get("/pendingMentors", getPendingMentors);
module.exports = router;