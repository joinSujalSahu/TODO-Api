import { Todo } from "../models/todo_model";

export const createTodo = (data: any) => Todo.create(data);

export const getTodos = (userId: string) =>
  Todo.find({ userId });

export const findTodoById = (id: string) =>
  Todo.findById(id);

export const deleteTodo = (id: string) =>
  Todo.findByIdAndDelete(id);