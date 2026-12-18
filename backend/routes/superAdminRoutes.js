const express = require("express");
const router = express.Router();

const { createSuperAdmin } = require("../controllers/superAdminController");

const {
    authenticateToken,
    authorizeRoles,
    ROLES,
} = require("../middleware/authMiddleware"); // <-- use your actual filename

router.post(
    "/create",
    authenticateToken,
    authorizeRoles(ROLES.SUPERADMIN),
    createSuperAdmin
);

module.exports = router;

