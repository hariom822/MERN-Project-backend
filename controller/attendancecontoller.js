const Attendance = require("../model/attendancemodel")

exports.addattendance = async (req, res) => {
  try {
    console.log("sdasa",req.body)
    const { batch, course, timetable, date, students } = req.body;
    if (!batch || !course || !date || !students) {
      return res.status(400).json({
        success: false,
        message: "Batch, Course, Date and Students are required",
      });
    }
    const existing = await Attendance.findOne({
      batch,
      course,
      date,
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Attendance already exists for this date",
      });
    }

    const attendance = await Attendance.create({
      batch,
      course,
      timetable,
      date,
      students,
    });

    res.status(201).json({
      success: true,
      message: "Attendance created successfully",
      data: attendance,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.allattendance = async (req, res) => {
  try {
    const attendance = await Attendance.find().populate("batch").populate("course")
      .populate("timetable").populate("students.student");

    res.status(200).json({
      success: true,
      count: attendance.length,
      data: attendance,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.oneattendance = async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id)
      .populate("batch")
      .populate("course")
      .populate("timetable")
      .populate("students.student");

    if (!attendance) {
      return res.status(404).json({
        success: false,
        message: "Attendance not found",
      });
    }

    res.status(200).json({
      success: true,
      data: attendance,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
exports.checkAttendance = async (req, res) => {
  try {
    const { batch, course, date } = req.query;

    const data = await Attendance.findOne({
      batch,
      course,
      date
    })
      .populate({
        path: "students.student",
        populate: {
          path: "visitorId",
          model: "visitor"  
        }
      });

    res.status(200).json({
      success: true,
      data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
exports.getAttendanceByBatch = async (req, res) => {
  try {
    const { batch, course } = req.query;

    const data = await Attendance.find({
      batch,
      course
    })
      .populate("students.student")
      .sort({ date: 1 });

    res.status(200).json({
      success: true,
      data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
exports.updateattendance = async (req, res) => {
  try {
    const updated = await Attendance.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Attendance not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Attendance updated successfully",
      data: updated,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
exports.getBatchAttendanceDates = async (req, res) => {
  try {
    const { batch, course } = req.query;

    const data = await Attendance.find({ batch, course })
      .select("date")
      .sort({ date: 1 });

    res.json(data);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.deleteattandance = async (req, res) => {
  try {
    const { id } = req.body;

    const deleted = await Attendance.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Attendance not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Attendance deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
