import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

connectDB();

app.get("/", (req, res) => {
  req.send("Server is running");
});

app.listen(PORT, () => {
  console.log(`Server is connected at port: ${PORT}`);
});
