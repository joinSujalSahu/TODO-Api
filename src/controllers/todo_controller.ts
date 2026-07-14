import { Request, Response } from "express";
import {
  createTodo,
  getTodos,
  findTodoById,
  deleteTodo,
} from "../repositories/todo_repo";

export const createTodoHandler = async (req: any, res: Response) => {
  const todo = await createTodo({
    ...req.body,
    userId: req.user.id,
  });
  res.json(todo);
};

export const getTodosHandler = async (req: any, res: Response) => {
  const todos = await getTodos(req.user.id);
  res.json(todos);
};

export const updateTodo = async (req: any, res: Response) => {
  const todo = await findTodoById(req.params.id);

  if (!todo) return res.status(404).json({ message: "Not found" });

  if (todo.userId.toString() !== req.user.id)
    return res.status(403).json({ message: "Unauthorized" });

  Object.assign(todo, req.body);
  await todo.save();

  res.json(todo);
};

export const deleteTodoHandler = async (req: any, res: Response) => {
  await deleteTodo(req.params.id);
  res.json({ message: "Deleted" });
};

export const toggleStatus = async (req: any, res: Response) => {
  const todo = await findTodoById(req.params.id);

  if (!todo) return res.status(404).json({ message: "Not found" });

  todo.status = todo.status === "pending" ? "completed" : "pending";
  await todo.save();

  res.json(todo);
};