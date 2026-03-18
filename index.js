const express = require("express");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;   // Fallback port if not in .env



// ====================== MIDDLEWARE ======================
app.use(express.json());                                   // Parse JSON bodies
app.use(express.urlencoded({ extended: true }));           // Parse form data

// Serve static files (for images)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ====================== ROUTES ======================
const productRoutes = require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");

app.use("/product", productRoutes);
app.use("/user", userRoutes);

// ====================== 404 NOT FOUND ======================
app.use((req, res) => {
    return res.status(404).json({ message: "Route Not Found" });
});

// ====================== DATABASE CONNECTION ======================
const connectdb = require("./config/connectDB");

connectdb()
    .then(() => {
        console.log("✅ Database connected successfully");
    })
    .catch((err) => {
        console.error("❌ Database connection failed:", err);
    });

// ====================== START SERVER ======================
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});