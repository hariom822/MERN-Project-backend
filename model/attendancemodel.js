const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    batch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "batch",
      required: true
    },

    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "course",
      required: true
    },

    timetable: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "timetable"
    },

    date: {
      type: Date,
      required: true
    },

    students: [
      {
        student: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "student",
          required: true
        },

        status: {
          type: String,
          enum: ["present", "absent", "online"],
          required: true
        }
      }
    ],

    isactive: {
      type: Boolean,
      default: true
    }
  },

);

module.exports = mongoose.model("attendance", attendanceSchema);
