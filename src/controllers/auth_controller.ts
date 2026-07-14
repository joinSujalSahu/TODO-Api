import { Request, Response } from "express";
import { createUser, findUserByEmail } from "../repositories/user_repo";
import { generateToken } from "../utils/jwt";

export const register = async (req: Request, res: Response) => {
  const user = await createUser(req.body);
  res.json(user);
};

export const login = async (req: Request, res: Response) => {
  const user = await findUserByEmail(req.body.email);

  if (!user) return res.status(400).json({ message: "Invalid" });

  const isMatch = await user.comparePassword(req.body.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid" });

  const token = generateToken(user._id.toString());

  res.json({ token });
};