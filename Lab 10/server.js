require("dotenv").config();
const mongoose = require("mongoose");
const app = require("./app");

const PORT = Number(process.env.PORT) || 5000;
const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

async function startServer() {
    if (!MONGO_URI) {
        console.error("Missing MONGO_URI environment variable.");
        console.error("Set MONGO_URI in Lab 10/.env (local) or in Railway Variables (cloud).");
        process.exit(1);
    }

    try {
        await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
        console.log("Successful Connection to MongoDB");

        const server = app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server listening on http://0.0.0.0:${PORT}`);
        });

        const shutdown = async () => {
            console.log("Shutting down server...");
            server.close(async () => {
                await mongoose.connection.close();
                process.exit(0);
            });
        };

        process.on("SIGINT", shutdown);
        process.on("SIGTERM", shutdown);
    } catch (error) {
        console.error("Failed to connect to MongoDB:", error.message);
        console.error("Check MONGO_URI in Lab 10/.env, compose.yaml, or Railway Variables.");
        process.exit(1);
    }
}

startServer();
