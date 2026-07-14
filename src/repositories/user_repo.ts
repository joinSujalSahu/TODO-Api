import { User } from "../models/user_model";

export const createUser = (data: any) => User.create(data);

export const findUserByEmail = (email: string) =>
  User.findOne({ email });