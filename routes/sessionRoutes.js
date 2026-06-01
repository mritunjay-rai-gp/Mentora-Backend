const express = require('express');
const router = express.Router();
const {auth} = require('../middlewares/auth');
const {createSession,getMySessions,getMentorSessions,getSessionById} = require('../controllers/sessionController');
router.post("/createSession",auth,createSession);
router.get("/my-sessions",auth,getMySessions);
router.get("/mentor/:mentorId",getMentorSessions);
router.get("/:sessionId", getSessionById);
module.exports = router;
