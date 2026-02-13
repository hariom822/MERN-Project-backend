const express = require("express")
const route = express.Router();
const studentcontroller = require("../controller/studentcontroller")
route.post("/", studentcontroller.addstudent)
route.get("/findone/:id", studentcontroller.onesudent)
route.get("/findall", studentcontroller.allstudent)
route.delete("/delete/:id", studentcontroller.deletestudent)
route.post("/active/:id", studentcontroller.activestudent)
route.post("/update/:id", studentcontroller.updatestudent)

module.exports = route;