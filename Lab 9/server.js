require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const postsRouter = require("./routes/postsRouter");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/mini-twitter";

// Built-in middleware to parse JSON payloads
app.use(express.json());

// Application-level logger middleware (Lab 9 Slide 11)
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Root health check endpoint
app.get("/", (req, res) => {
    res.send("Mini-Twitter REST API (MongoDB) is running!");
});

// Mount posts router (Lab 9 Slides 16-19)
app.use("/posts", postsRouter);

// 404 fallback for unknown routes
app.use((req, res) => {
    res.status(404).send("Page not found");
});

function startHttpServer() {
    const server = app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${server.address().port}`);
    });

    server.on("error", (err) => {
        if (err.code === "EADDRINUSE" || err.code === "EACCES") {
            console.log(`Port ${PORT} is unavailable (${err.code}), attempting fallback port 3001...`);
            const fallback = app.listen(3001, () => {
                console.log(`Server running on http://localhost:${fallback.address().port}`);
            });
        } else {
            throw err;
        }
    });
}

async function startServer() {
    try {
        await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
        console.log("Successful Connection to MongoDB");
        startHttpServer();
    } catch (error) {
        console.error("Failed to connect to MongoDB:", error.message);
        console.error("Check your MONGODB_URI in Lab 9/.env or ensure MongoDB is running.");
        process.exit(1);
    }
}

if (require.main === module) {
    startServer();
}

module.exports = app;
