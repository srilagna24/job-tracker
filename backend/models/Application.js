const mongoose = require("mongoose");

const ApplicationSchema = new mongoose.Schema({
 company: String,
 role: String,
 status: String,
 date: String,
 link: String
});

module.exports = mongoose.model("Application", ApplicationSchema);