const { connectDB } = require('./utils/db-connect.js');
const express = require('express');
const cors = require('cors');
// ...existing code...
const helmet = require("helmet");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const alertsRoutes = require("./routes/alertRoutes");
const counsellingRoutes = require("./routes/counsellingRoutes");
const mapRoutes = require("./routes/mapRoutes");
const dotenv = require('dotenv');
dotenv.config({ path: '.env.local' }); // Explicitly load .env.local
console.log("Loaded MONGODB_URI:", process.env.MONGODB_URI);
console.log("Loaded jwt secret", process.env.JWT_SECRET);

const PORT = process.env.PORT || 5000;
const app = express();
app.use(cors());
app.use(helmet());
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/alerts", alertsRoutes);
app.use("/counselling", counsellingRoutes);
app.use("/maps", mapRoutes);


app.listen(PORT, async () => {
    
    try {
        await connectDB(); // Call the function.
        console.log(`MongoDB connected successfully. Server running on port ${PORT}`);
    } catch (error) {
        console.log(`Error connecting to database: ${error}`);
    }
});
