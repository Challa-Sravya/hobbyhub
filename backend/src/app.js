const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ status: "OK" });
});

app.use("/api/events", require("./routes/event.routes"));

module.exports = app;
