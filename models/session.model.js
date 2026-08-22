const mongoose = require("mongoose"); 

const session = new mongoose.Schema({
     idSession: Number,
      sessionDate: Date, 
      startTime: String,
      endTime: String, 
      meetingLink: String }); 

module.exports = mongoose.model("Session", session);