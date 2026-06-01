const mongoose = require("mongoose");
const bookingSchema = new mongoose.Schema(
  {
    session: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Session",
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    mentor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    amount: Number,
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "refunded"],
      default: "pending",
    },
    status: {
      type: String,
      enum: [
        "upcoming",
        "completed",
        "cancelled",
      ],
      default: "upcoming",
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("Booking",bookingSchema);