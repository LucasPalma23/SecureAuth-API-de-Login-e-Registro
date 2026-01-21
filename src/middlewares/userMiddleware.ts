import { Request, Response, NextFunction } from "express";
import { validateToken } from "../utils/jwt";
import { handleJwtError } from "../utils/handleJwtErrors";

interface CustomRequest extends Request {
  userId?: string;
}

export class UserMiddleware {
  async validationToken(req: CustomRequest, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(400).json({ success: false, error: "Error found token or invalid!" });
    }

    const token = authHeader.replace("Bearer ", "");

    try {
      const decoded = validateToken(token) as { id: string };
      req.userId = decoded.id;
      next();
    } catch (err) {
      return handleJwtError(err, res);
    }
  }
}
