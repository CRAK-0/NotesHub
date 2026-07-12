import express from "express";
import cookieParser from "cookie-parser";
import logger from "./middleware/loggers.js";

const app = express();

app.use(express.json());

app.use(cookieParser());

app.use(express.urlencoded({ extended: true }));

app.use(logger);

//routes
import userrouter from "./routes/user.routes.js";
import noterouter from "./routes/note.routes.js";

//routes api

app.use("/api/v1/users", userrouter);
app.use("/api/v1/notes", noterouter);

export default app;
