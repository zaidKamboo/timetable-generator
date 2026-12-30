const express = require("express");
const cron = require("node-cron");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const helmet = require("helmet");

const connectToDb = require("./configs/database_config");
const setupSocket = require("./socket");
const { deactivateInactiveUsers } = require("./utils");

const app = express();

const PORT = process.env.PORT || 5000;

// Trust proxy (enable when running behind a trusted reverse proxy)
if (process.env.TRUST_PROXY === "true") {
    app.set("trust proxy", 1);
}

// Disable framework disclosure
app.disable("x-powered-by");

// Security middleware
app.use(helmet());

// CORS configuration
const allowedOrigins = (
    process.env.CLIENT_URL || "http://localhost:5173,http://localhost:5174"
)
    .split(",")
    .map((origin) => origin.trim());

app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            return callback(new Error("Not allowed by CORS"));
        },
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        credentials: true,
    })
);

// Request parsing
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

// Cookie parser
app.use(cookieParser());

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "TT Gen. backend is running",
    });
});

// API routes
app.use("/api/user", require("./routers/user_router"));
app.use("/api/timetable", require("./routers/timetable_router"));
app.use("/api/analytics", require("./routers/analytics_router"));
app.use("/api/setting", require("./routers/settings_router"));
app.use("/api/contact", require("./routers/contact_messages_router"));
app.use("/api/testimonial", require("./routers/testimonial_router"));
app.use("/api/profile", require("./routers/profile_router"));
app.use("/api/notification", require("./routers/notification_router"));
app.use("/api/department", require("./routers/department_router"));
app.use("/api/course", require("./routers/course_router"));
app.use("/api/class", require("./routers/class_router"));

// Centralized error handler
app.use((err, req, res, next) => {
    console.error("Server Error:", err);

    if (res.headersSent) {
        return next(err);
    }

    res.status(err.status || 500).json({
        success: false,
        message:
            process.env.NODE_ENV === "production"
                ? "Internal server error"
                : err.message,
    });
});

// Start application
const startServer = async () => {
    try {
        // Connect database before accepting requests
        await connectToDb();

        const expressServer = app.listen(PORT, () => {
            console.log(`TT Gen. backend listening on port ${PORT}`);
        });

        // Initialize Socket.IO
        setupSocket(expressServer);

        // Schedule maintenance job
        if (process.env.ENABLE_CRON !== "false") {
            cron.schedule("0 0 * * *", async () => {
                try {
                    console.log("Running user maintenance job...");

                    await deactivateInactiveUsers(7);

                    console.log("User maintenance completed.");
                } catch (error) {
                    console.error("User maintenance failed:", error);
                }
            });
        }

    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();