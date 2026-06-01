const User = require('../models/userModel');
module.exports.approveMentor = async (req,res) => {
    try{
        const user = await User.findById(req.params.id);
        user.isMentor = true;
        user.mentorProfile.isApproved = true;
        await user.save();
        res.json({message : "Mentor approved successfully"});
    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

module.exports.getPendingMentors = async (req, res) => {
  try {
    const mentors = await User.find({
      "mentorProfile.isApproved": false,
    }).populate("mentorProfile.skills");

    console.log("Pending Mentors Found:", mentors.length);

    res.render("pending", {
      mentors,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
};