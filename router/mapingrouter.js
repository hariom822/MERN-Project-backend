const express = require("express");
const router = express.Router();
const mapingcontroller = require("../controller/mapingcontoller")
router.post("/",mapingcontroller.addmapping)
router.get("/findall",mapingcontroller.allmapping)
router.get("/findone/:id",mapingcontroller.onemapping)
router.delete("/delete/:id",mapingcontroller.deletemapping)
router.put("/update/:id",mapingcontroller.updatemapping)
module.exports=router;