const express = require("express")
const router = express.Router();

const attendancerouter = require("../controller/attendancecontoller")
router.post("/",attendancerouter.addattendance);
router.get("/all",attendancerouter.allattendance);
router.get("/fetchone/:id",attendancerouter.oneattendance);
router.delete("/delete",attendancerouter.deleteattandance);
router.put("/update/:id", attendancerouter.updateattendance);
router.get("/check", attendancerouter.checkAttendance);
router.get("/bybatch", attendancerouter.getAttendanceByBatch);
router.get("/dates", attendancerouter.getBatchAttendanceDates);
module.exports = router;