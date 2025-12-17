require("dotenv").config();
const mongoose = require("mongoose");
const app = require("./src/app");

mongoose
    .connect(process.env.MONGO_URI)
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
