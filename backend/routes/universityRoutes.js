const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Normalize a university DB row into a predictable shape for the frontend
function normalizeUniversityRow(row) {
    if (!row) return row;

    // derive courses as an array from several possible column shapes
    let courses = [];
    try {
        if (Array.isArray(row.courses) && row.courses.length) {
            courses = row.courses;

        } else if (row.available_courses) {
            // available_courses may be JSON, array, or comma-separated string
            if (Array.isArray(row.available_courses) && row.available_courses.length) {
                courses = row.available_courses;
            } else if (typeof row.available_courses === "string" && row.available_courses.trim()) {
                // try JSON parse first, then comma-split fallback
                try {
                    const parsed = JSON.parse(row.available_courses);
                    if (Array.isArray(parsed)) courses = parsed;
                } catch (e) {
                    courses = row.available_courses.split(",").map((s) => s.trim()).filter(Boolean);
                }
            }

        } else if (typeof row.courses === "string" && row.courses.trim()) {
            courses = row.courses.split(",").map((s) => s.trim()).filter(Boolean);

        } else if (row.course_name && String(row.course_name).trim()) {
            courses = [String(row.course_name).trim()];

        } else if (row.course && String(row.course).trim()) {
            courses = [String(row.course).trim()];

        } else if (row.program && String(row.program).trim()) {
            courses = [String(row.program).trim()];
        }
    } catch (e) {
        courses = [];
    }

    // Fees: prefer explicit values, otherwise provide a readable default
    const fees = row.fees ?? row.fee ?? row.tuition ?? row.tuition_fee ?? "Not Available";

    return {
        ...row,
        // normalized shapes for frontend
        courses,
        fees,
        available_courses: Array.isArray(row.available_courses) ? row.available_courses : (row.available_courses || null),
    };
}

// GET ALL UNIVERSITIES
router.get("/", (req, res) => {
    // Support query params: search (by name), location, course (search in description)
    const { search, location, course } = req.query;

    let sql = "SELECT * FROM universities WHERE 1=1";
    const params = [];

    if (search) {
        sql += " AND university_name LIKE ?";
        params.push(`%${search}%`);
    }

    if (location) {
        sql += " AND location LIKE ?";
        params.push(`%${location}%`);
    }

    if (course) {
        // We don't have a dedicated courses table in the current schema;
        // search the description column for course keywords as a lightweight filter.
        sql += " AND description LIKE ?";
        params.push(`%${course}%`);
    }

    db.query(sql, params, (err, results) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ message: "Server error" });
        }

        // normalize each row so frontend receives consistent `courses`/`fees` keys
        const normalized = (results || []).map(normalizeUniversityRow);
        res.json(normalized);
    });
});

// GET UNIVERSITY BY ID
router.get("/:id", (req, res) => {
    const { id } = req.params;
    const sql = "SELECT * FROM universities WHERE id = ?";

    db.query(sql, [id], (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Server error" });
        }

        if (!results.length) {
            return res.status(404).json({ message: "University not found" });
        }

        const normalized = normalizeUniversityRow(results[0]);
        res.json(normalized);
    });
});

module.exports = router;