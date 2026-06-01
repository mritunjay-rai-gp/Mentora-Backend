const Category = require('../models/categoryModel');
module.exports.createCategory= async (req,res)=>{
    try{
    const{name,description,image}= req.body;
    const existingCategory = await Category.findOne({name})
    if (existingCategory){
        return res.status(400).json({
            message:'Category already exists'
        });
    }
    const category = await Category.create({name,description,image});
    res.status(201).json({
        message:"Category created successfully",
        category
    });
    } catch(err){
        res.status(500).json({error:err.message});
    }
};
module.exports.getAllCategories = async (req,res)=>{
    try{
        const categories = await Category.find()
        res.status(200).json(categories);
    }catch (err){
        res.status(500).json({error:err.message});
    }
};