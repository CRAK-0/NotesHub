import express from "express";

const app = express();

const PORT = 3000;

app.get("/", (res, req) => {
  req.send("Server is running");
});

app.listen(PORT, () => {
  console.log(`Server is connected at port: ${PORT}`);
});
