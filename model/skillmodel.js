const mongoose = require('mongoose')

const skill = new mongoose.Schema({
    name: {
    type: String,
    required: true
  },
    duration: {
    type: String, 
    required: true
  },
    price: {
    type: Number, 
    required: true
  },
    mode: {
    type: String,
    enum: ["online", "offline"],
    default: "online"
  }
},{ timestamps: true })


module.exports = mongoose.model('skill', skill)