require("dotenv").config();
const express = require('express');
const app = express();
const path = require('path')
const cookieParser= require('cookie-parser')
const userRouter = require('./routes/userRoutes')
const categoryRouter = require('./routes/categoryRoutes');
const SkillRouter = require('./routes/skillRoutes');
const uploadRouter = require("./routes/uploadRoutes");
const mentorRouter = require('./routes/mentorRoutes');
const adminRoutes = require('./routes/adminRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const sessionRoutes = require('./routes/sessionRoutes');
const connectDB = require('./config/mongooseConnection');
const PORT= process.env.PORT || 3000;
const cors = require('cors')
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://mentora-frontend-sand.vercel.app"
  ],
  credentials: true
}));
connectDB();
app.set("view engine","ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(cookieParser());
app.use("/user",userRouter);
app.use("/category",categoryRouter);
app.use("/skill",SkillRouter);
app.use("/api",uploadRouter);
app.use('/mentor',mentorRouter);
app.use('/admin',adminRoutes);
app.use('/booking',bookingRoutes);
app.use('/session',sessionRoutes);
app.listen(PORT,()=>console.log("Server is connected on",PORT));