const express = require("express");
const router = express.Router();
const feeshcontroller = require("../controller/feeshcontroller")
router.post("/",feeshcontroller.addfeesh)
router.get("/findall",feeshcontroller.allfeesh)
router.get("/findone/:id",feeshcontroller.onefeesh)
router.delete("/delete/:id",feeshcontroller.deletefeesh)
router.put("/update/:id",feeshcontroller.updatefeesh)
module.exports=router;