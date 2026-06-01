const mongoose = require('mongoose');
const userSchema = mongoose.Schema({
    userName :{
        type:String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: /^[a-z0-9_.]{5,20}$/
    }, 
    fullName :{
        type: String,
        required: true,
    },
    email :{
        type : String,
        required: true,
        unique: true,
        trim: true,
        lowercase:true,
    },
    phoneNumber :{
        type: String,
        required: true,
        unique: true,
    },
    password :{
        type: String,
        required: true,
    },
    otp: {
        type: String,
    },
    otpExpires: {
        type: Date,
    },
    isVerified:{
        type: Boolean,
        default : false
    },
    appreciate :{
        type: mongoose.Schema.Types.ObjectId,
        ref : "User"
    },
    bio :{
        type: String,
        default: ""
    },
    profilePic :{
        type: String,
        default: ""
    },
    isMentor :{
        type: Boolean,
        default: false
    },
    role:{
        type: String,
        enum: ["user","admin"],
        default: "user"
    },
    mentorProfile :{
        skills:[
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Skill"
            }
        ],
        experience :{
            type: String,
            default: ""
        },
        hourlyRate: {
            type: Number,
            default: 0
        },
        availability: [
            {
                day: String,
                slots: [String]
            }
        ],
        rating: {
            type: Number,
            default: 0
        },
        totalReviews: {
            type: Number,
            default: 0
        },
        resume: {
            type: String,
            default: ""
        },
        documents:{
            tenthMarksheet: String,
            twelfthMarksheet: String,
            graduationProof: String
        },
        isApproved: {
            type: Boolean,
            default: false
        }
    }
})
module.exports= mongoose.model("User",userSchema)
