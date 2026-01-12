require("dotenv").config();
const mongoose = require("mongoose");

console.log("URI:", process.env.MONGO_URI);

mongoose
mongoose.connect(process.env.MONGO_URI, {
    family: 4,
})
    .then(() => {
        console.log("✅ Mongo connected");
        process.exit(0);
    })
    .catch(err => {
        console.error("❌ Mongo failed:", err.message);
        process.exit(1);
    });
