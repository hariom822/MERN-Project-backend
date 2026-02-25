const express = require('express');
const mongoose = require('mongoose');
const cron = require("node-cron");
const cors = require('cors');

require("dotenv").config()
const fileupload=require("express-fileupload")
const app = express();
const port=process.env.PORT;
const url =process.env.MONGO_URI;
console.log(url);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(fileupload());
mongoose.connect(url)
.then(() => {
    console.log("Connected to MongoDB");
})
.catch((err) => {
    console.error("Error connecting to MongoDB:", err);
});

const userrouter = require("./router/userrouter");
app.use("/users",userrouter)

const employerouter =require("./router/employerouter");
app.use("/employe",employerouter)

const skillRoutre=require("./router/skillrouter")
app.use("/skill",skillRoutre)

const courseRoute = require("./router/corserouter");
app.use("/course", courseRoute);

const studentRoute = require("./router/studentrouter");
app.use("/student", studentRoute);

const tutorRouter = require("./router/tutorsrouter");
app.use("/tutor",tutorRouter)

const batchRouter = require("./router/batchrouter");
app.use("/batch",batchRouter)

const visitorsRouter = require("./router/visitorsrouter");
app.use("/visitor",visitorsRouter)

const timetableRouter = require("./router/timetablerouter")
app.use("/timetable",timetableRouter)

const mapingRouter = require("./router/mapingrouter");
app.use("/mapping",mapingRouter)

const feeshRouter = require("./router/feeshrouter");
app.use("/feesh",feeshRouter)

const tutormapping = require("./router/tutormappingrouter")
app.use("/tutormapping",tutormapping)

const attendancerouter = require("./router/attendance")
app.use("/attendance",attendancerouter)

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})