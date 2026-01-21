import { Response } from "express";
import jwt from "jsonwebtoken";

export const handleJwtError = (err: unknown, res: Response) => {
  if (err instanceof jwt.TokenExpiredError) {
    return res.status(401).json({ success: false, error: "Expires token!" });
  }

  if (err instanceof jwt.JsonWebTokenError) {
    return res.status(401).json({ success: false, error: "Invalid token!" });
  }

  console.error("Error validating token: ", err);
  return res.status(500).json({ success: false, error: "An internal server error occurred while validating the token." });
}
