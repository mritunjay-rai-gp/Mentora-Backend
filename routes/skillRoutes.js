const express = require('express');
const router = express.Router();
const {createSkill,getSkillByCategory,getAllSkills} = require("../controllers/skillController");
router.post('/createSkill',createSkill);
router.get('/allSkills',getAllSkills);
router.get('/:categoryId',getSkillByCategory);
module.exports = router;