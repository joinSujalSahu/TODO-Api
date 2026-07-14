import jwt from "jsonwebtoken";

const SECRET = "secret123";

export const generateToken = (id: string) => {
  return jwt.sign({ id }, SECRET);
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, SECRET) as { id: string };
};