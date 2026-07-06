const express = require("express");
const router = express.Router();
const controller = require("../controllers/rapportController");
const auth = require("../middleware/auth");

router.post("/", auth, controller.createRapport);
router.get("/:commune_id", auth, controller.getRapports);

module.exports = router;