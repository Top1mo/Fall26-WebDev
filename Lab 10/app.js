const express = require("express");
const cors = require("cors");
const postsRouter = require("./routes/postsRouter");

const app = express();

// Enable CORS for the deployed frontend origin when CLIENT_URL is configured
const corsOptions = process.env.CLIENT_URL
    ? { origin: process.env.CLIENT_URL }
    : {};
app.use(cors(corsOptions));

// Built-in middleware to parse JSON payloads
app.use(express.json());

// Application-level logger middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Root endpoint
app.get("/", (req, res) => {
    res.send("Mini-Twitter REST API (MongoDB) is running!");
});

// Health check endpoint used by CI tests and Railway verification
app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});

// Mount posts router
app.use("/posts", postsRouter);

// 404 fallback for unknown routes
app.use((req, res) => {
    res.status(404).send("Page not found");
});

module.exports = app;
