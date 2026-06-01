const Session = require("../models/sessionModel");
const User = require("../models/userModel");
module.exports.createSession = async function (req, res) {
  try {

    const {
      title,
      description,
      date,
      startTime,
      endTime,
      price,
      meetingLink,
    } = req.body;

    const user = await User.findById(req.userId);

    if (
      !user.isMentor ||
      !user.mentorProfile.isApproved
    ) {
      return res.status(403).json({
        message: "Only approved mentors can create sessions",
      });
    }

    const session = await Session.create({
      mentor: req.userId,
      title,
      description,
      date,
      startTime,
      endTime,
      price,
      meetingLink,
    });

    res.status(201).json({
      message: "Session created successfully",
      session,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Something went wrong",
    });
  }
};
module.exports.getMySessions = async function (req, res) {
  try {

    const sessions = await Session.find({
      mentor: req.userId
    }).sort({ date: 1 });

    res.status(200).json({
      sessions
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }};

module.exports.getMentorSessions = async function (req, res) {
  try {

    const sessions = await Session.find({
      mentor: req.params.mentorId,
      status: "available"
    }).sort({ date: 1 });

    res.status(200).json({
      sessions
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};
module.exports.getSessionById = async (req,res)=>{
  try{

    const session =
      await Session.findById(
        req.params.sessionId
      );

    res.json({
      session
    });

  }catch(err){

    res.status(500).json({
      error: err.message
    });

  }
}