const express = require('express');
const router = express.Router();
const upload = require('../middlewares/multer')
const {auth}= require('../middlewares/auth');
const {applyMentor,getMentorsBySkill,getMentorProfile} = require('../controllers/mentorController');
router.post(
  "/apply-mentor",
  auth,
  upload.fields([
    { name: "resume", maxCount: 1 },
    { name: "tenthMarksheet", maxCount: 1 },
    { name: "twelfthMarksheet", maxCount: 1 },
    { name: "graduationProof", maxCount: 1 }
  ]),
  applyMentor
);
router.get('/skill/:skillId',getMentorsBySkill);
router.get('/:mentorId',getMentorProfile);
module.exports=router;