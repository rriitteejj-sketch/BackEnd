const mongoose = require("mongoose"); 

const disponibilite = new mongoose.Schema({
     idAvailability: Number, 
     dayOfWeek: String, 
     isAvailable: Boolean });

 module.exports = mongoose.model("Disponibilite", disponibilite);
