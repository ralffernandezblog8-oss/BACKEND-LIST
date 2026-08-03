require("dotenv").config();
const express = require("express");
const cors = require("cors");

const animalRoutes = require("./routes/animalRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

const authRoutes = require("./routes/authRoutes");

app.use("/auth", authRoutes);


app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Task API is running"
    });
});

app.use("/animals", animalRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});