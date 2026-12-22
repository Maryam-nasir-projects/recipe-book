// app.js: builds the Express app (middleware + routes). Does NOT start listening.
const express = require("express");
const cors = require("cors");
const recipesRouter = require("./routes/recipes");

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || "*" })); // who may call us
app.use(express.json());                                     // read JSON bodies

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/recipes", recipesRouter);

// Anything else: a clean JSON 404
app.use((req, res) => res.status(404).json({ message: "Route not found" }));

// Last safety net: any error nobody caught becomes a JSON 500
app.use((err, req, res, next) => {
  console.error(err);
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Body is not valid JSON" });
  }
  res.status(500).json({ message: "Server error" });
});

module.exports = app;