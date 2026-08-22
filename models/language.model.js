const mongoose = require("mongoose");

const languageSchema = new.mongoose.Schema({
    idLangue : Number,
    name : String,
    code: String
});

module.exports=mongoose.model("Langue", languageSchema);