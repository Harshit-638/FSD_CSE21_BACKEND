import express from "express";
import studentRoutes from "./routes/studentRoutes.js";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", experiment: "Exp_10_Mongoose" });
});

app.use("/students", studentRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

app.use((err, req, res, _next) => {
  console.error(err);
  res.status(500).json({ success: false, message: err.message || "Internal server error" });
});

export default app;
