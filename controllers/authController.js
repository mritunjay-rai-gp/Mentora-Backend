const User = require('../models/userModel');
const bcrypt = require('bcrypt');
const generateToken = require('../utils/generateToken');
const mailSender = require('../utils/mailSender');
module.exports.registerUser = async function (req, res) {
  try {
    const { userName, fullName, email, phoneNumber, password } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const existingUser = await User.findOne({ email });
    if (existingUser && existingUser.isVerified) {
      return res.status(400).json({ message: "User already exists" });
    }
      if (existingUser && !existingUser.isVerified) {

      existingUser.otp = otp;
      existingUser.otpExpires = Date.now() + 5 * 60 * 1000;

      await existingUser.save();

      await mailSender(
        user.email,
        "Verify your Mentora account 🔐",
        `
        <div style="font-family:Arial;padding:20px">
          <h2>Welcome to Mentora 🖥️</h2>
          <p>Your OTP for account verification is:</p>
          <h1 style="background:#ffb996;padding:10px;width:130px;text-align:center">
            ${otp}
          </h1>
          <p>This OTP will expire in <b>5 minutes</b>.</p>
          <p>Learn good 🧑🏻‍🎓<br/><b>Mentora Team</b></p>
        </div>
        `
      );

      return res.status(200).json({
        message: "OTP resent",
        userId: existingUser._id
      });
    }


    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const user = await User.create({
      userName,
      fullName,
      email,
      phoneNumber,
      password: hash,
      otp,
      otpExpires: Date.now() + 5 * 60 * 1000,
      isVerified: false
    });
    // 5️⃣ Send Email
    await mailSender(
      user.email,
      "Verify your Mentora account 🔐",
      `
      <div style="font-family:Arial;padding:20px">
        <h2>Welcome to Mentora 🖥️</h2>
        <p>Your OTP for account verification is:</p>
        <h1 style="background:#ffb996;padding:10px;width:130px;text-align:center">
          ${otp}
        </h1>
        <p>This OTP will expire in <b>5 minutes</b>.</p>
        <p>Learn good 🧑🏻‍🎓<br/><b>Mentora Team</b></p>
      </div>
      `
    );

    
  

    return res.status(201).json({
      message: "OTP sent to Email",
      userId: user._id
    });

  } catch (error) {
  console.log("ERROR:", error);
  res.status(500).json({ error: error.message });
  }
};
module.exports.loginUser= async function(req,res){
    try{
        let {email,password} = req.body
        let user = await User.findOne({email})
        if(!user) return res.send("Email or password is not correct");
        if (!user.isVerified) return res.send("User is not verified");
        bcrypt.compare(password,user.password,function(err,result){
            if(result){
                let token = generateToken(user)
                res.cookie("token",token,{httpOnly:true})
                return res.status(200).json({

   message:"Login Successfully",

   token,

   user
});
            }else{
                return res.status(400).json({message:"Invalid credentials"})
            }
        })
    } catch(error){
         res.status(500).json({message:"Something went wrong"})
    }
    
};
module.exports.logoutUser = async function(req,res){
    try{
        res.cookie("token","");
        res.redirect("/")
    } catch(error){
        res.status(500).json({message:"Try again later"})
    }
}
module.exports.verifyOtp = async function (req,res){
    try{
        const {userId, otp}= req.body;
        const user = await User.findById(userId);
        if(!user) return res.status(400).json({message:"User not found"});
        if(user.otp!== otp||user.otpExpires<Date.now()){
            return res.status(400).json({message:"Invalid or expire Otp"});
        }
        user.otp = undefined;
        user.otpExpires=undefined;
        user.isVerified=true;
        await user.save();
        return res.status(200).json({message:"Otp verified"});

    }catch (err){
        res.status(500).json({error:err.message});
    }
};