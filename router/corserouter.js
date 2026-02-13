const express = require("express");
const router = express.Router();
const courseController = require("../controller/corsecontroller");

router.post("/", courseController.addCourse);            
router.get("/allcourse", courseController.allCourse);    
router.get("/onecourse/:id", courseController.oneCourse);
router.put("/updatecourse/:id", courseController.updateCourse);
router.delete("/deletecourse/:id", courseController.deleteCourse);

module.exports = router;
