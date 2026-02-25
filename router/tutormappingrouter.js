const express=require("express");
const router=express.Router();
const tutormapping=require("../controller/tutormaping")

router.post("/",tutormapping.addmapping)
router.get("/findall",tutormapping.allmapping)
router.get("/findone/:id",tutormapping.onemapping)
router.delete("/delete/:id",tutormapping.deletemapping)
router.put("/update/:id",tutormapping.updatemapping)

module.exports = router;