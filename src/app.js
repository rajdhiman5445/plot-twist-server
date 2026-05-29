const express = require("express");
const cors = require("cors");
const booksRouter = require("./routes/books");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Plot Twist server is running",
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    uptime: process.uptime(),
  });
});

app.use("/api/books", booksRouter);

module.exports = app;
