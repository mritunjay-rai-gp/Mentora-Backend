const Booking = require("../models/bookingModel");
const Session = require("../models/sessionModel");

module.exports.bookSession = async function (req, res) {
  try {

    const session = await Session.findById(
      req.params.sessionId
    );

    if (!session) {
      return res.status(404).json({
        message: "Session not found"
      });
    }

    const booking = await Booking.create({
      session: session._id,
      student: req.userId,
      mentor: session.mentor,
      amount: session.price
    });

    session.bookedStudents.push(req.userId);

    await session.save();

    res.status(201).json({
      message: "Session booked successfully",
      booking
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};
module.exports.getMyBookings = async (req,res)=>{
    try{

        const bookings = await Booking.find({
            student: req.userId
        })
        .populate("mentor","fullName")
        .populate("session");

        res.status(200).json({
            bookings
        });

    }catch(err){

        res.status(500).json({
            error: err.message
        });

    }
}