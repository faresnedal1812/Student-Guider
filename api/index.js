import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.route.js";
import userRoutes from "./routes/user.route.js";
import adminRoutes from "./routes/admin.route.js";
import resourceRoutes from "./routes/resource.route.js";
import cookieParser from "cookie-parser";

const app = express();
dotenv.config({ quiet: true });

app.use(express.json());
app.use(cookieParser());

mongoose
  .connect(process.env.MONGO_DB_URI)
  .then(() => {
    console.log("DB is connected successfully");
  })
  .catch((error) => {
    console.log(error.message);
  });

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/resource", resourceRoutes);

app.use((err, req, res, next) => {
  if (err) {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal server error";
    res.status(statusCode).json({
      success: false,
      statusCode,
      message,
    });
  }
});

app.listen(3000, () => {
  console.log("Server is running on port 3000!");
});
