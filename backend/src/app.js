const prisma = require("./config/prisma");
const cors = require("cors");
const express = require("express");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");
const workspaceRoutes = require("./routes/workspaceRoutes");
const commentRoutes = require("./routes/commentRoutes");
const activityRoutes = require("./routes/activityRoutes");
const app = express();


const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins
}));
app.use(express.json());


app.use("/api/auth", authRoutes);
app.use("/api/workspaces", workspaceRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/activities", activityRoutes);
app.get("/",(req,res)=>{
    res.send("SaaS Project Management API is running!");
})
app.get("/db-test",async(req,res)=>{
    try{
        await prisma.$queryRaw `SELECT 1`;
        res.status(200).json({
            message:"Database connected Successfully"
        })
    }catch(error){
        console.log("DataBase connection error",error)
        res.status(500).json({
            message:"Database connection failed"
        })
    }
})

app.get("/api/profile",authMiddleware,(req,res)=>{
    res.status(200).json({
        message:"Profile accessed successfully",
        user:req.user
    })
})

module.exports = app;