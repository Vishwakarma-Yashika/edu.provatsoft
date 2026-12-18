const db = require("../config/db");
const bcrypt = require("bcrypt");
const transporter = require("../config/mailConfig");
const jwt = require("jsonwebtoken");

let otpStore = {};


// ========================
// REGISTER CONTROLLER
// ========================

exports.register = async (req, res) => {

    const {
        name,
        email,
        password,
        role,

        fullName,
        address,
        phone,
        ssc,
        hsc,
        bachelor,
        lastQualification,
        targetCourse,
        targetCountry,
        intake,
        additionalInfo
    } = req.body;

    try {

        // 1. CHECK USER EXISTS
        const checkUser = "SELECT * FROM users WHERE email = ?";

        db.query(checkUser, [email], async (err, results) => {
            if (err) return res.status(500).json({ message: "Server error" });

            if (results.length > 0) {
                return res.status(400).json({ message: "User already exists" });
            }

            // 2. HASH PASSWORD
            const hashedPassword = await bcrypt.hash(password, 10);

            // 3. INSERT USER (LOGIN TABLE)
            const sql = `
                INSERT INTO users (name, email, password, role)
                VALUES (?, ?, ?, ?)
            `;

            db.query(sql, [name, email, hashedPassword, role || "student"], (err, result) => {

                if (err) {
                    return res.status(500).json({ message: "Error creating user" });
                }

                const userId = result.insertId;

                // 4. INSERT STUDENT PROFILE
                const profileSql = `
                    INSERT INTO student_profiles (
                        user_id,
                        fullName,
                        address,
                        phone,
                        ssc,
                        hsc,
                        bachelor,
                        lastQualification,
                        targetCourse,
                        targetCountry,
                        intake,
                        additionalInfo
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                `;

                db.query(profileSql, [
                    userId,
                    fullName,
                    address,
                    phone,
                    ssc,
                    hsc,
                    bachelor,
                    lastQualification,
                    targetCourse,
                    targetCountry,
                    intake,
                    additionalInfo
                ]);

                return res.status(201).json({
                    message: "User registered successfully"
                });
            });
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
// ========================
// LOGIN CONTROLLER
// ========================

exports.login = (req, res) => {

    const { email, password } = req.body;

    const sql =
        "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], async (err, results) => {

        if (err) {

            return res.status(500).json({
                message: "Server error",
            });
        }

        if (results.length === 0) {

            return res.status(404).json({
                message: "User not found",
            });
        }

        const user = results[0];

        // PASSWORD CHECK
        const isMatch =
            await bcrypt.compare(password, user.password);

        if (!isMatch) {

            return res.status(401).json({
                message: "Invalid password",
            });
        }

        const role = user.role;

        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET || "change_this_secret",
            { expiresIn: "8h" }
        );

        res.status(200).json({
            message: "Login successful",

            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: role,
            },

            token,
        });
    });
};


// ========================
// SEND OTP
// ========================

exports.sendOtp = async (req, res) => {

    const { email } = req.body;

    try {

        // GENERATE 6 DIGIT OTP
        const otp =
            Math.floor(100000 + Math.random() * 900000);

        // STORE OTP TEMPORARILY
        otpStore[email] = otp;

        // SEND EMAIL
        await transporter.sendMail({

            from: "ardravenugopal2004@gmail.com",

            to: email,

            subject: "Edu.ProvatSoft Password Reset OTP",

            html: `
                <h2>Your OTP Code</h2>
                <h1>${otp}</h1>
                <p>This OTP expires soon.</p>
            `,
        });

        res.status(200).json({
            message: "OTP sent successfully",
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Failed to send OTP",
        });
    }
};
// ========================
// VERIFY OTP
// ========================

exports.verifyOtp = async (req, res) => {

    const { email, otp } = req.body;

    try {

        // CHECK OTP
        if (otpStore[email] == otp) {

            res.status(200).json({
                message: "OTP verified successfully",
            });

        } else {

            res.status(400).json({
                message: "Invalid OTP",
            });
        }

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "OTP verification failed",
        });
    }
};
// ========================
// RESET PASSWORD
// ========================

exports.resetPassword = async (req, res) => {

    const { email, password } = req.body;

    try {

        // HASH NEW PASSWORD
        const hashedPassword =
            await bcrypt.hash(password, 10);

        const sql =
            "UPDATE users SET password = ? WHERE email = ?";

        db.query(

            sql,

            [hashedPassword, email],

            (err, result) => {

                if (err) {

                    console.log(err);

                    return res.status(500).json({
                        message: "Password reset failed",
                    });
                }

                res.status(200).json({
                    message: "Password updated successfully",
                });
            }
        );

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Server error",
        });
    }
};

// ========================
// CHANGE PASSWORD
// ========================

exports.changePassword = async (req, res) => {
    try {

        const { currentPassword, newPassword } = req.body;

        const userId = req.user.id;

        db.query(
            "SELECT * FROM users WHERE id = ?",
            [userId],
            async (err, results) => {

                if (err) {
                    return res.status(500).json({
                        message: "Database error"
                    });
                }

                if (results.length === 0) {
                    return res.status(404).json({
                        message: "User not found"
                    });
                }

                const user = results[0];

                const isMatch = await bcrypt.compare(
                    currentPassword,
                    user.password
                );

                if (!isMatch) {
                    return res.status(400).json({
                        message: "Current password is incorrect"
                    });
                }

                const hashedPassword =
                    await bcrypt.hash(newPassword, 10);

                db.query(
                    "UPDATE users SET password = ? WHERE id = ?",
                    [hashedPassword, userId],
                    (err) => {

                        if (err) {
                            return res.status(500).json({
                                message: "Failed to update password"
                            });
                        }

                        return res.status(200).json({
                            message: "Password updated successfully"
                        });
                    }
                );
            }
        );

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Server error"
        });
    }
};