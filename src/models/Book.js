const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({}, { strict: false, collection: "books" });

module.exports = mongoose.model("Book", bookSchema);
