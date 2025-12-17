const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
    {
        title: String,
        hobby: String,
        date: Date,
        location: String,
        description: String,
        contactInfo: String,
    },
    { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);
