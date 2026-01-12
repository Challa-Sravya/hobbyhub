require("dotenv").config();
const mongoose = require("mongoose");
const app = require("./src/app");
console.log("MONGO_URI =", process.env.MONGO_URI)

mongoose.connection.on("connected", () => {
    console.log("✅ MongoDB connected");
});

mongoose.connection.on("error", (err) => {
    console.error("❌ MongoDB connection error:", err.message);
});
mongoose.connect(process.env.MONGO_URI, {
    family: 4,
})
    .then(() => {
        console.log("Mongo URI:", process.env.MONGO_URI);
        console.log("MongoDB connected");
        app.listen(5000, () => {
            console.log("Server running on http://localhost:5000");
        });
    })
    .catch(err => {
        console.error("Mongo error:", err);
    });
