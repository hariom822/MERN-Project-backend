const express = require("express")
const route = express.Router();
const studentcontroller = require("../controller/studentcontroller");
const auth = require("../middleware/auth")

// const studentmodel = require("../model/studentmodel");
route.post("/", studentcontroller.addstudent)
route.get("/findone/:id",auth, studentcontroller.onesudent)
route.get("/findall", studentcontroller.allstudent)
route.delete("/delete/:id", studentcontroller.deletestudent)
route.post("/active/:id", studentcontroller.activestudent)
route.post("/batchchange/:studentId", studentcontroller.batchchange)
route.post("/update/:id", studentcontroller.updatestudent)

module.exports = route;