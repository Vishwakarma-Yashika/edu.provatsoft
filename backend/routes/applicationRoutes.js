const express = require("express");
let multer;
const path = require("path");

try {
    multer = require("multer");
} catch (e) {
    console.warn("Optional dependency 'multer' is not installed. File upload routes will be disabled.");
    multer = null;
}

const router = express.Router();

const applicationController = require("../controllers/applicationController");
const { authenticateToken, authorizeRoles, ROLES } = require("../middleware/authMiddleware");

// multer storage config (only if multer is available)
let upload = null;
if (multer) {
    const storage = multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, path.join(__dirname, "..", "uploads"));
        },
        filename: function (req, file, cb) {
            const ext = path.extname(file.originalname);
            const base = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
            cb(null, `${base}${ext}`);
        },
    });

    // accept only pdf and images, max 5MB per file
    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

    const fileFilter = (req, file, cb) => {
        const allowed = ["application/pdf", "image/jpeg", "image/png", "image/jpg"];
        if (allowed.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Invalid file type. Only PDF and images are allowed."));
        }
    };

    upload = multer({ storage, fileFilter, limits: { fileSize: MAX_FILE_SIZE } });
} else {
    // fallback no-op uploader so routes can mount without crashing
    upload = {
        fields: () => (req, res, next) => {
            req.files = {};
            next();
        }
    };
}

// APPLY (supports file uploads: marksheet, idProof, photo)
router.post("/apply", upload.fields([
    { name: "marksheet", maxCount: 1 },
    { name: "idProof", maxCount: 1 },
    { name: "photo", maxCount: 1 }
]), applicationController.apply);


// GET ALL APPLICATIONS
router.get(
    "/all",
    authenticateToken,
    authorizeRoles(ROLES.UNIVERSITY_ADMIN, ROLES.SUPERADMIN),
    applicationController.getApplications
);


// GET MY APPLICATIONS (students)
router.get(
    "/my",
    authenticateToken,
    applicationController.getMyApplications
);


// GET APPLICATION HISTORY
router.get(
    "/history/:id",
    authenticateToken,
    applicationController.getApplicationHistory
);


// UPDATE STATUS
router.put(
    "/status/:id",
    authenticateToken,
    authorizeRoles(ROLES.UNIVERSITY_ADMIN, ROLES.SUPERADMIN),
    applicationController.updateStatus
);


// STATS: applications by status (accepted/rejected/pending)
router.get(
    "/stats/status",
    authenticateToken,
    authorizeRoles(ROLES.SUPERADMIN),
    applicationController.getStatsByStatus
);

// STATS: applications per university
router.get(
    "/stats/university",
    authenticateToken,
    authorizeRoles(ROLES.SUPERADMIN),
    applicationController.getStatsByUniversity
);

module.exports = router;