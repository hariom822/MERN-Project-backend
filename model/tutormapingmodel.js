const mongoose = require("mongoose");
const mappingSchema = new mongoose.Schema({
  name: {
    type: String,
    // required: true
  },
  tutor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "tutor",
    required: true
    },
    batch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "batch",
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});
module.exports = mongoose.model("TutorMapping", mappingSchema);