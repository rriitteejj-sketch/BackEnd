const mongoose = require("mongoose"); 

const reservation = new mongoose.Schema({
     idBooking: Number, 
     bookingDate: Date, 
     status: String, 
     totalPrice: Number }); 

module.exports = mongoose.model("Reservation", reservation);