import express from "express";
import home from "./middleware/loggers.js";

const app = express();

app.use("/", home);

export default app;
