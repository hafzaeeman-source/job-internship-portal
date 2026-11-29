
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const seedJobs = require("./config/seedJobs");

const jobRoutes = require("./routes/jobRoutes");
const authRoutes = require("./routes/authRoutes");

const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB before handling API requests
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        next(error);
    }
});

app.get("/", (req, res) => {
    res.send("CareerConnect Backend is Running!");
});

app.use("/api/jobs", jobRoutes);
app.use("/api/auth", authRoutes);

app.use(errorMiddleware);

// Run local server only during local development
if (require.main === module) {
    const PORT = process.env.PORT || 5000;

    const startServer = async () => {
        await connectDB();
        await seedJobs();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    };

    startServer().catch((error) => {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    });
}

module.exports = app;
