const db = require("../config/db");
const bcrypt = require("bcrypt");

exports.createSuperAdmin = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        // Check if email already exists
        db.query(
            "SELECT * FROM users WHERE email = ?",
            [email],
            async (err, result) => {
                if (err) {
                    return res.status(500).json({
                        success: false,
                        message: "Database error",
                    });
                }

                if (result.length > 0) {
                    return res.status(400).json({
                        success: false,
                        message: "Email already exists",
                    });
                }

                const hashedPassword = await bcrypt.hash(password, 10);

                db.query(
                    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
                    [name, email, hashedPassword, "superadmin"],
                    (err) => {

                        if (err) {
                            console.log("🔥 DB ERROR:", err);   // ADD THIS
                            return res.status(500).json({
                                success: false,
                                message: "Failed to create Super Admin",
                                error: err.sqlMessage || err.message  // ADD THIS
                            });
                        }
                        return res.status(201).json({
                            success: true,
                            message: "Super Admin Created Successfully",
                        });
                    }
                );
            }
        );
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
