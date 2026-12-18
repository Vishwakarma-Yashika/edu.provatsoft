const jwt = require("jsonwebtoken");

// Role constants — use these values across the app
exports.ROLES = {
    STUDENT: "student",
    UNIVERSITY: "university",
    SUPERADMIN: "superadmin",
};

// Authenticate token middleware
exports.authenticateToken = (req, res, next) => {
    const authHeader = req.headers["authorization"] || req.headers["Authorization"];
    if (!authHeader) return res.status(401).json({ message: "No token provided" });

    const parts = authHeader.split(" ");
    const token = parts.length === 2 && parts[0] === "Bearer" ? parts[1] : authHeader;

    jwt.verify(token, process.env.JWT_SECRET || "change_this_secret", (err, decoded) => {
        if (err) return res.status(401).json({ message: "Invalid or expired token" });

        console.log("DECODED TOKEN:", decoded);
        req.user = decoded;
        next();
    });




};

// Authorization middleware: allow only if user's role is in allowed roles
// Usage: authorizeRoles(ROLES.UNIVERSITY_ADMIN, ROLES.SUPERADMIN)
exports.authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !req.user.role) {
            return res.status(403).json({ message: "Access denied" });
        }

        if (allowedRoles.includes(req.user.role)) {
            return next();
        }

        return res.status(403).json({ message: "Insufficient permissions" });
    };
};

// Convenience middleware to require a single role
exports.requireRole = (role) => {
    return (req, res, next) => {
        if (!req.user || req.user.role !== role) {
            return res.status(403).json({ message: "Insufficient permissions" });
        }
        next();
    };
};
