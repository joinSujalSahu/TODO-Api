import { Router } from "express";
import {
  createTodoHandler,
  getTodosHandler,
  updateTodo,
  deleteTodoHandler,
  toggleStatus,
} from "../controllers/todo_controller";
import { authMiddleware } from "../middlewares/auth_middleware";

const router = Router();

router.post("/", authMiddleware, createTodoHandler);
router.get("/", authMiddleware, getTodosHandler);
router.put("/:id", authMiddleware, updateTodo);
router.delete("/:id", authMiddleware, deleteTodoHandler);
router.patch("/:id/status", authMiddleware, toggleStatus);

export default router;