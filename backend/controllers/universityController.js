const db = require("../config/db");
const bcrypt = require("bcrypt");

exports.createUniversityAdmin = async (req, res) => {
    console.log("BODY RECEIVED:", req.body);
    try {
        const {
            name,
            email,
            password,
            phone,
            designation,
            university_name,
        } = req.body;

        console.log("REQ BODY:", req.body);
        console.log("name:", name);
        console.log("university_name:", university_name);

        // Check if email already exists
        db.query(
            "SELECT * FROM users WHERE email = ?",
            [email],
            async (err, results) => {

                if (err) {
                    console.log("Select Error:", err);

                    return res.status(500).json({
                        message: "Database Error",
                        error: err.sqlMessage || err.message
                    });
                }

                if (results.length > 0) {
                    return res.status(400).json({
                        message: "Email already exists",
                    });
                }

                const hashedPassword = await bcrypt.hash(password, 10);

                // Insert into users table
                db.query(
                    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
                    [name, email, hashedPassword, "university"],
                    (err, userResult) => {

                        if (err) {
                            console.log("User Insert Error:", err);

                            return res.status(500).json({
                                message: "Failed to create user",
                                error: err.sqlMessage || err.message
                            });
                        }

                        const userId = userResult.insertId;

                        // Insert into university_admins
                        db.query(
                            "INSERT INTO university_admins (user_id, university_name, phone, designation) VALUES (?, ?, ?, ?)",
                            [userId, university_name, phone, designation],
                            (err) => {

                                if (err) {
                                    console.log("University Admin Insert Error:", err);

                                    return res.status(500).json({
                                        message: "Failed to create university admin",
                                        error: err.sqlMessage || err.message
                                    });
                                }

                                return res.status(201).json({
                                    success: true,
                                    message: "University Admin Created Successfully",
                                });
                            }
                        );
                    }
                );
            }
        );
    } catch (err) {
        console.log(err);

        res.status(500).json({
            message: "Failed to create user",
            error: err.message
        });
    }
};