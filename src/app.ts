import express from "express";
import authRoutes from "./routes/auth_routes";
import todoRoutes from "./routes/todo_routes";

const app = express();

// middleware
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);

// health check (optional but useful)
app.get("/", (req, res) => {
  res.send("API Running...");
});

export default app;