import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

const app = express();
dotenv.config({ quiet: true });

mongoose
  .connect(process.env.MONGO_DB_URI)
  .then(() => {
    console.log("DB is connected successfully");
  })
  .catch((error) => {
    console.log(error.message);
  });

app.listen(3000, () => {
  console.log("Server is running on port 3000!");
});
