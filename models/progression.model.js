const mongoose = require("mongoose");

const progression = new mongoose.Schema({
    idProgress : Number,
    currentLevel : String,
    completedLessons : Number,
    progressPercentage : Number,
    lastUpdate: Date
});

module.exports=mongoose.model("Progression", progression);