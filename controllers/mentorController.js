const User = require("../models/userModel");
const mailSender = require("../utils/mailSender");

module.exports.applyMentor = async (req, res) => {
  try {
    let { skills, experience, hourlyRate } = req.body;

    skills = JSON.parse(skills);

    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        error: "User not found",
      });
    }
const files = req.files;

user.mentorProfile = {
  skills,
  experience,
  hourlyRate,
  resume: files.resume?.[0]?.path || "",
  documents: {
    tenthMarksheet: files.tenthMarksheet?.[0]?.path || "",
    twelfthMarksheet: files.twelfthMarksheet?.[0]?.path || "",
    graduationProof: files.graduationProof?.[0]?.path || ""
  },
  isApproved: false
};
console.log(skills);
console.log(typeof skills);

    await user.save();

    await mailSender(
      user.email,
      "Application Submitted Successfully",
      `
      <div style="font-family:Arial;padding:20px">
        <h2>Hi, it's Mentora 🖥️</h2>
        <p>Your mentor application has been submitted successfully.</p>
        <p>Our team will review your profile and documents shortly.</p>
        <br/>
        <p>Keep learning and keep growing 🚀</p>
        <p><b>Mentora Team</b></p>
      </div>
      `
    );

    return res.status(200).json({
      message: "Application submitted successfully",
    });

  } catch (err) {
    console.error("Apply Mentor Error:", err);

    return res.status(500).json({
      error: err.message,
    });
  }
};
module.exports.getMentorsBySkill = async (req, res) => {
  try {
    const mentors = await User.find({
      isMentor: true,
      "mentorProfile.isApproved": true,
      "mentorProfile.skills": req.params.skillId,
    })
      .populate("mentorProfile.skills")
      .select("-password");

    res.status(200).json({
      mentors,
    });

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};
module.exports.getMentorProfile = async (req,res)=>{
    try{

        const mentor = await User.findById(
            req.params.mentorId
        ).populate("mentorProfile.skills");

        res.json({
            mentor
        });

    }catch(err){

        res.status(500).json({
            error: err.message
        });

    }
}