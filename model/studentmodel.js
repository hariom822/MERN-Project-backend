const mongoose = require("mongoose");
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "course",
  },
  fees:{
    type:Number,
  },
  status:{
    type:String,
    enum:["active","inactive"],
    default:"active"
  },
  isactive:{
    type:Boolean,
    enum:[true,false],
    default:true
  },
  date:{
    type:Date,
    default:Date.now
  }
});
const studentmodel = mongoose.model("student", studentSchema);
module.exports = studentmodel;