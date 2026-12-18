const express = require("express");
const router = express.Router();

const universityController = require("../controllers/universityController");

// Super Admin creates a University Admin
router.post("/create-admin", universityController.createUniversityAdmin);

module.exports = router;