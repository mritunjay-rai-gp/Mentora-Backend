const mongoose = require('mongoose');
const sessionSchema = mongoose.Schema({
    mentor:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        default:"",
    },
    date:{
        type:Date,
        required:true,
    },
    startTime:{
        type:String,
        default:"",
    },
    endTime:{
        type:String,
        default:"",
    },
    price:{
        type:String,
        required:true,
    },
    meetingLink:{
        type:String,
        required:true,
    },
    maxStudents:{
        type:String,
        default: 1
    },
    bookedStudents:[{
        type:mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    status:{
        type:String,
        enum :["available","booked","completed","cancelled"],
        default:"available",
    },

},{timestamps:true});
module.exports=mongoose.model("Session",sessionSchema);