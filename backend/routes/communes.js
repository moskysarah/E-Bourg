const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/role");

const communeController = require("../controller/communeController");

// infos commune
router.get("/:id", auth, communeController.getCommune);

// quartiers
router.get("/:id/quartiers", auth, communeController.getQuartiers);

// ajouter quartier (admin commune)
router.post("/quartier", auth, role("admin_commune"), communeController.addQuartier);

module.exports = router;

