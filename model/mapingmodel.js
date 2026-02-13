const mongoose = require("mongoose");
const mappingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "course",
    required: true
    },
    skill: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "skill",
    required: true
  },
 
  createdAt: {
    type: Date,
    default: Date.now
  }
});
module.exports = mongoose.model("Mapping", mappingSchema);