import mongoose, { Schema, Document } from "mongoose";

export interface ITodo extends Document {
  title: string;
  description: string;
  status: "pending" | "completed";
  userId: mongoose.Types.ObjectId;
}

const todoSchema = new Schema<ITodo>({
  title: String,
  description: String,
  status: {
    type: String,
    enum: ["pending", "completed"],
    default: "pending",
  },
  userId: { type: Schema.Types.ObjectId, ref: "User" },
});

export const Todo = mongoose.model<ITodo>("Todo", todoSchema);