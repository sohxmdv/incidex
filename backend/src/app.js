const authRoutes = require("./routes/authRoutes");
const incidentRoutes = require("./routes/incidentRoutes");
const teamRoutes = require("./routes/teamRoutes");
const commentRoutes = require("./routes/commentRoutes");
const userRoutes = require("./routes/userRoutes");

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

/**
 * app.js
 *
 * Configures the Express application: global middleware and the base
 * health-check route only. No routes/controllers/models are wired here
 * yet — this file's sole responsibility is app-level configuration,
 * kept separate from server.js (which owns starting the HTTP server),
 * per clean architecture / separation of concerns.
 */

const app = express();

// --- Global Middleware ---

// Enable CORS so the frontend (served from a different origin during
// development) can communicate with this API.
app.use(
    cors({
        origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
        credentials: true,
    })
);

// Parse incoming JSON request bodies.
app.use(express.json());

// Parse cookies on incoming requests (needed later for auth/session
// handling via httpOnly refresh cookies, per Frontend Architecture §7).
app.use(cookieParser());

app.use("/api/auth", authRoutes);

app.use("/api/incidents", incidentRoutes);

app.use("/api/teams", teamRoutes);

app.use("/api", commentRoutes);

app.use("/api/users", userRoutes);
// --- Health Check ---

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Incidex Backend Running 🚀",
    });
});

module.exports = app;