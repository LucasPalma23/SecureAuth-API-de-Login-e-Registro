import "dotenv/config";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT Key does not exist!");
}

export const generateTokenUserPublic = (payload: string) => {
  return jwt.sign({ id: `${payload}` }, JWT_SECRET, { expiresIn: "1d" });
}

export const validateToken = (token: string) => {
  return jwt.verify(token, JWT_SECRET);
}
