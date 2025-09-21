import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.route.js";

const app = express();
dotenv.config({ quiet: true });

app.use(express.json());

mongoose
  .connect(process.env.MONGO_DB_URI)
  .then(() => {
    console.log("DB is connected successfully");
  })
  .catch((error) => {
    console.log(error.message);
  });

app.use("/api/auth", authRoutes);


app.use((err, req, res, next) => {
  if (err) {
    const statusCode = err.statusCode;
    const message = err.message;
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
