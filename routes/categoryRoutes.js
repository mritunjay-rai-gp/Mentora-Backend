const express = require('express');
const router = express.Router();
const {createCategory, getAllCategories} = require('../controllers/categoryController');
router.post("/createCategory",createCategory);
router.get("/allCategories",getAllCategories);
module.exports = router;