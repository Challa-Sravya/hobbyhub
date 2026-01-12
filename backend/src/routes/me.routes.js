const router = require("express").Router();
const requireAuth = require("../middleware/requireAuth");

router.get("/", requireAuth, (req, res) => {
    res.json(req.user);
});

module.exports = router;