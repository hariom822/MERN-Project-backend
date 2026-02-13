const mongoose = require("mongoose");

const course = new mongoose.Schema(
  {
    coursename: {
      type: String,
      required: true
    },
    duration: {
      type: String, 
      required: true
    },
    fees: {
      type: Number,
      required: true
    },
    level: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      default: "beginner"
    },
    skill: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "skill",
      required: true
    },
    description: {
      type: String
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    },

    status: {
      type: String,
      default: "active"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("course", course);
