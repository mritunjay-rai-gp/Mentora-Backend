const Skill = require('../models/skillModel');
module.exports.createSkill = async (req,res)=>{
    try{
    const {name,category,description}= req.body;
    const existingSkill = await Skill.findOne({name});
    if(existingSkill){
        return res.status(400).json({
            message: "Skill already exist"
        });
    };
    const skill = Skill.create({name,category,description});
    res.status(201).json({
        message:"Skill created successsfully"
    })
    } catch(err){
        res.status(500).json({error:err.message});
    }

}
module.exports.getSkillByCategory= async (req,res)=>{
    try{
        const {categoryId} = req.params;
        const skills = await Skill.find({category:categoryId})
                                  .populate("category","name");
        res.status(200).json(skills);

    }catch(err){
        res.status(500).json({error:err.message});
    }
};
module.exports.getAllSkills = async (req,res)=>{
    try{
        const skills = await Skill.find()
                                .populate("category","name");
        res.status(200).json(skills);
    } catch(err){
        res.status(500).json({error:err.message});
    }
};