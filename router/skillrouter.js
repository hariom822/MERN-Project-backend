const express=require('express');
const route=express.Router();

const skillcontroller=require("../controller/skillcontroller")

route.post("/",skillcontroller.addskill)
route.get("/findone/:id",skillcontroller.oneskill)
route.get("/findall",skillcontroller.allskill)
route.delete("/delete/:id",skillcontroller.deleteskill)
route.post("/update/:id",skillcontroller.updateskill)

module.exports=route
// student 5 active 6 




