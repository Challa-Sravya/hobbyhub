const router = require("express").Router();
const Event = require("../models/Event");
const requireAuth = require("../middleware/requireAuth");

// GET all events
// router.get("/", requireAuth, async (req, res) => {
//     const events = await Event.find().sort({ date: 1 });
//     res.json(events);
// });
router.get("/", requireAuth, async (req, res) => {
    const events = await Event.find()
        .populate("createdBy", "name email")
        .sort({ date: 1 });

    res.json(events);
});


// CREATE event
router.post("/", requireAuth, async (req, res) => {
    const { title, description, date } = req.body;

    if (!title || !date) {
        return res.status(400).json({ message: "Title and date are required" });
    }

    const event = await Event.create({
        title,
        description,
        date,
        createdBy: req.user._id,
    });

    res.status(201).json(event);
});

// DELETE event (only owner)
router.delete("/:id", requireAuth, async (req, res) => {
    const event = await Event.findById(req.params.id);

    if (!event) {
        return res.status(404).json({ message: "Event not found" });
    }

    if (event.createdBy.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: "Forbidden" });
    }

    await event.deleteOne();
    res.json({ ok: true });
});

module.exports = router;
