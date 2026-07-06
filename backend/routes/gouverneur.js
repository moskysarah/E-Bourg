const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const role = require("../middleware/role");

router.get("/dashboard", auth, role("gouverneur"), (req, res) => {
    res.json({
        message: "Bienvenue Gouverneur",
        user: req.user
    });
});

module.exports = router;