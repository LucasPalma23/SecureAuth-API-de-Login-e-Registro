import { Router } from "express";
import { UserController } from "../controllers/userController";
import { UserMiddleware } from "../middlewares/userMiddleware";

const router = Router();
const controller = new UserController();
const middleware = new UserMiddleware();

router.post("/signup", (req, res) => controller.SingUp(req, res));
router.post("/signin", (req, res) => controller.SignIn(req, res));
router.get("/profile", (req, res, next) => middleware.validationToken(req, res, next), (req, res) => controller.getLoggedUserPublic(req, res));

export default router;
