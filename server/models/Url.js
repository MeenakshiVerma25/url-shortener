const mongoose = require("mongoose");

const UrlSchema = new mongoose.Schema({
  originalUrl: String,
  shortId: String
});

module.exports = mongoose.model("Url", UrlSchema);
