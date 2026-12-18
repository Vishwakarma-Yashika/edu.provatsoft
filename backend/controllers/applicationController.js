const db = require("../config/db");
const { ROLES } = require("../middleware/authMiddleware");

// ======================
// SUBMIT APPLICATION
// ======================

exports.apply = (req, res) => {

    console.log("BODY:", req.body);
    console.log("FILES:", req.files);
    const {
        student_id,
        university_id,
        course_id,
        course_name,
        sop,
        applicant_name,
        //applicant_age,
        phone,
        applicant_email,
        marks_10,
        marks_12,
        address

    } = req.body;

    // accept either course_name or course_id from frontend; use whichever is provided
    //const courseToInsert = course_name || course_id || null;

    // Basic validation to avoid DB errors and to return clear messages
    if (!student_id || !university_id || !sop) {
        return res.status(400).json({ message: "Missing required fields: student_id, university_id, sop" });
    }

    try {
        // debug incoming request body and files to help diagnosing 500s
        console.debug("Apply endpoint received body:", req.body);
        console.debug("Apply endpoint received files:", req.files);

        // handle uploaded files (multer stores file info on req.files)
        const marksheetPath = req.files && req.files.marksheet ? req.files.marksheet[0].path : null;
        const idProofPath = req.files && req.files.idProof ? req.files.idProof[0].path : null;
        const photoPath = req.files && req.files.photo ? req.files.photo[0].path : null;

        // Convert falsy or "0" course_id to null to prevent foreign key errors on empty courses table
        const courseIdToInsert = (!course_id || course_id === "0" || course_id === "null" || course_id === "") ? null : course_id;

        const sql = `
        INSERT INTO applications 
        (student_id, university_id, course_id, course_name, sop, applicant_name, applicant_email, phone, marks_10, marks_12, address, marksheet_path, id_proof_path, photo_path, status)
        VALUES ( ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending')
    `;

        db.query(
            sql,
            [student_id, university_id, courseIdToInsert, course_name, sop, applicant_name, applicant_email, phone, marks_10, marks_12, address, marksheetPath, idProofPath, photoPath],
            (err, result) => {
                if (err) {
                    console.error("DB INSERT error:", err);
                    // return limited error info to client for debugging while avoiding stack traces
                    return res.status(500).json({
                        message: "Application submission failed",
                        error: err.message || "Database error"
                    });
                }

                return res.status(201).json({
                    message: "Application submitted successfully 🚀",
                    applicationId: result.insertId
                });
            }
        );
    } catch (ex) {
        console.error("Unexpected error in apply handler:", ex);
        return res.status(500).json({ message: "Unexpected server error", error: ex.message });
    }
};


// ===============================
// GET ALL APPLICATIONS
// ===============================

exports.getApplications = (req, res) => {

    const sql = `
        SELECT 
            applications.id,
            users.name AS student_name,
            users.email,
            universities.university_name,
            applications.course_name,
            applications.phone,
            applications.sop,
            applications.status,
            applications.applied_at,
            applications.marks_10,
            applications.marks_12,
            applications.address
        FROM applications
        JOIN users
            ON applications.student_id = users.id
        JOIN universities
            ON applications.university_id = universities.id
    `;

    db.query(sql, (err, results) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Failed to fetch applications"
            });
        }

        res.status(200).json(results);
    });
};


// ===============================
// GET MY APPLICATIONS (for students)
// Returns applications for the authenticated student and
// includes the latest status timestamp from history when available.
// ===============================
exports.getMyApplications = (req, res) => {
    const studentId = req.user && req.user.id;

    if (!studentId) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    const sql = `
        SELECT 
            applications.id,
            universities.university_name AS university,
            applications.course_name AS course,
            applications.sop,
            applications.status,
            (
                SELECT created_at FROM application_status_history
                WHERE application_id = applications.id
                ORDER BY created_at DESC
                LIMIT 1
            ) AS status_changed_at
        FROM applications
        JOIN universities ON applications.university_id = universities.id
        WHERE applications.student_id = ?
        ORDER BY applications.id DESC
    `;

    db.query(sql, [studentId], (err, results) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ message: "Failed to fetch applications" });
        }

        res.status(200).json(results);
    });
};


// ===============================
// GET APPLICATION HISTORY
// Returns status change history for a specific application.
// Students may access only their own application's history.
// University admins and super admins may access any.
// ===============================
exports.getApplicationHistory = (req, res) => {
    const { id } = req.params;

    if (!id) return res.status(400).json({ message: "Bad request" });

    // First, fetch application to check ownership (for students)
    const qApp = `SELECT student_id FROM applications WHERE id = ?`;
    db.query(qApp, [id], (err, appRows) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ message: "Failed to fetch application" });
        }

        if (!appRows || appRows.length === 0) {
            return res.status(404).json({ message: "Application not found" });
        }

        const ownerId = appRows[0].student_id;

        // If requester is a student, ensure they own the application
        if (req.user.role === ROLES.STUDENT && req.user.id !== ownerId) {
            return res.status(403).json({ message: "Access denied" });
        }

        const qHistory = `
            SELECT id, application_id, old_status AS previous_status, new_status, changed_by, created_at AS changed_at
            FROM application_status_history
            WHERE application_id = ?
            ORDER BY created_at DESC
        `;

        db.query(qHistory, [id], (err2, rows) => {
            if (err2) {
                console.log(err2);
                return res.status(500).json({ message: "Failed to fetch history" });
            }

            res.status(200).json(rows);
        });
    });
};


// ===============================
// UPDATE APPLICATION STATUS
// ===============================

exports.updateStatus = (req, res) => {

    const { id } = req.params;

    const { status } = req.body;

    if (!status) {
        return res.status(400).json({ message: "New status is required" });
    }

    // Use transaction to update application and insert status history
    db.beginTransaction((txErr) => {
        if (txErr) {
            console.log(txErr);
            return res.status(500).json({ message: "Transaction start failed" });
        }

        // get current status
        const qCurrent = `SELECT status FROM applications WHERE id = ? FOR UPDATE`;
        db.query(qCurrent, [id], (err, rows) => {
            if (err) {
                console.log(err);
                return db.rollback(() => {
                    res.status(500).json({ message: "Failed to read application" });
                });
            }

            if (!rows || rows.length === 0) {
                return db.rollback(() => {
                    res.status(404).json({ message: "Application not found" });
                });
            }

            const previousStatus = rows[0].status;

            const qUpdate = `UPDATE applications SET status = ? WHERE id = ?`;
            db.query(qUpdate, [status, id], (err2, result) => {
                if (err2) {
                    console.log(err2);
                    return db.rollback(() => {
                        res.status(500).json({ message: "Failed to update status" });
                    });
                }

                const qInsertHistory = `
                    INSERT INTO application_status_history (application_id, old_status, new_status, changed_by, created_at)
                    VALUES (?, ?, ?, ?, NOW())
                `;

                const changedBy = req.user && req.user.id ? req.user.id : null;

                db.query(qInsertHistory, [id, previousStatus, status, changedBy], (err3, result3) => {
                    if (err3) {
                        console.log(err3);
                        return db.rollback(() => {
                            res.status(500).json({ message: "Failed to record history" });
                        });
                    }

                    db.commit((commitErr) => {
                        if (commitErr) {
                            console.log(commitErr);
                            return db.rollback(() => {
                                res.status(500).json({ message: "Commit failed" });
                            });
                        }

                        return res.status(200).json({
                            message: "Application updated successfully",
                            previousStatus,
                            newStatus: status,
                        });
                    });
                });
            });
        });
    });
};


// ===============================
// STATS: APPLICATIONS BY STATUS
// ===============================
exports.getStatsByStatus = (req, res) => {
    const sql = `SELECT status, COUNT(*) AS count FROM applications GROUP BY status`;

    db.query(sql, (err, results) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ message: "Failed to fetch stats" });
        }

        // normalize to an object { Pending: x, Accepted: y, Rejected: z }
        const stats = {};
        results.forEach((row) => {
            stats[row.status] = row.count;
        });

        res.status(200).json(stats);
    });
};


// ===============================
// STATS: APPLICATIONS BY UNIVERSITY
// ===============================
exports.getStatsByUniversity = (req, res) => {
    const sql = `
        SELECT u.university_name, COUNT(a.id) AS count
        FROM applications a
        JOIN universities u ON a.university_id = u.id
        GROUP BY u.university_name
        ORDER BY count DESC
        LIMIT 20
    `;

    db.query(sql, (err, results) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ message: "Failed to fetch university stats" });
        }

        res.status(200).json(results);
    });
};