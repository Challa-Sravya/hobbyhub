const router = require("express").Router();
const Event = require("../models/Event");

// GET /api/events
router.get("/", async (req, res) => {
    try {
        const events = await Event.find().sort({ date: 1 });
        res.json(events);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch events" });
    }
});

module.exports = router;
