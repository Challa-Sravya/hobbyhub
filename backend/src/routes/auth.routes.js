const router = require("express").Router();
const passport = require("passport");

// start login
router.get(
    "/google",
    passport.authenticate("google", { scope: ["profile", "email"] })
);

// callback
router.get(
    "/google/callback",
    passport.authenticate("google", { failureRedirect: "/" }),
    (req, res) => {
        // success → redirect to frontend
        res.redirect("http://localhost:5173");
    }
);

// logout
router.post("/logout", (req, res) => {
    req.logout(() => {
        res.json({ ok: true });
    });
});

module.exports = router;
