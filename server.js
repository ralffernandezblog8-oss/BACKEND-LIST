require("dotenv").config();

const express = require("express");
const cors = require("cors");
const pool = require("./database");

const animalRoutes = require("./routes/animalRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.json({
        message: "Task API is running"
    });
});

// Routes
app.use("/animals", animalRoutes);
app.use("/auth", authRoutes);

// Start Server
async function startServer() {
    try {
        const connection = await pool.getConnection();
        console.log("Connected to MySQL successfully");
        connection.release();

        app.listen(PORT, () => {
            console.log(`Server is running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Unable to connect to MySQL:", error.message);
        process.exit(1);
    }
}

startServer();