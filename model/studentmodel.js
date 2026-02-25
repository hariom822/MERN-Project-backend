const mongoose = require("mongoose");
const visitorsmodel = require("./visitorsmodel");
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
  
  },
  email: {
    type: String,
  
  },
  phone: {
    type: String,
  
  },
  city:{
    type:String
  },
  pincode:{
    type:String
  },
  state:{
    type:String
  },
  gender:{
    type:String
    
  },
   profileimage:{
    type:String
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "course",
  },
  visitorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "visitor",
  },
  batch:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "batch",
  },
  feesh:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"feesh"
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