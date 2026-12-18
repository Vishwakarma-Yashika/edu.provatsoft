// Load environment variables from .env
require("dotenv").config();

require("./config/db");

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const universityRoutes = require("./routes/universityRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const universityAdminRoutes = require("./routes/universityAdminRoutes");
const superAdminRoutes = require("./routes/superAdminRoutes");

const app = express();


// ======================
// MIDDLEWARE
// ======================

app.use(cors());

app.use(express.json());


// ======================
// ROUTES
// ======================

app.use("/api/auth", authRoutes);

app.use("/api/universities", universityRoutes);

app.use("/api/applications", applicationRoutes);
app.use("/api/university-admin", universityAdminRoutes);
app.use("/api/superadmin", superAdminRoutes);

// ======================
// TEST ROUTE
// ======================

app.get("/", (req, res) => {

    res.send("Edu.ProvatSoft Backend Running 🚀");
});


// ======================
// PORT
// ======================

const PORT = 5000;


// ======================
// SERVER START
// ======================

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);
});

app.use((req, res, next) => {
    console.log("🔥 Incoming request:", req.method, req.url);
    next();
});