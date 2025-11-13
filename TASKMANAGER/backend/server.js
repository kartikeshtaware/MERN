require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connnectDB = require("./config/db");
const app = express();

const authRoutes = require("./routes/authRoutes");

app.use(
    cors({
        origin:process.env.CLIENT_URL || "*",
        method: ["GET","POST","PUT","DELETE"],
        allowedHeaders:["Content-Type" , "Authorization"],
    })
)

//connect Database
connnectDB();

app.use(express.json());

// Routes

app.use("/api/auth",authRoutes);
// app.use("/api/users",userRoutes);
// app.use("/api/tasks",taskRoutes);
// app.use("/api/reports",reportRoutes);



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`server running on port ${PORT}`));