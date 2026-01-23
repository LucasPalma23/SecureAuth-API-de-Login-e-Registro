import { Request, Response } from "express";
import { UserService } from "../services/userServices";
import { CreateUserSchema, LoginUserSchema } from "../schemas/userSchema";

interface CustomRequest extends Request {
	userId?: string
}

export class UserController {
	private userService = new UserService();

	async SingUp(req: Request, res: Response) {
		const validated = CreateUserSchema.safeParse(req.body);

		if (!validated.success) {
			return res.status(400).json({ success: false, error: "Invalid or incomplete credentials!" });
		}

		try {
			const user = await this.userService.createUser(validated.data);
			return res.status(200).json({ success: true, message: "User created successfully!", user });
		} catch (err) {
			return res.status(500).json({ success: false, error: err instanceof Error ? err.message : "An internal server error occurred! Please try again later." });
		}
	}

	async SignIn(req: Request, res: Response) {
		const validated = LoginUserSchema.safeParse(req.body);


		if (!validated.success) {
			return res.status(400).json({ success: false, error: "Invalid or incomplete credentials!" })
		}

		try {
			const token = await this.userService.loginUser(validated.data.email, validated.data.password);

			return res.status(200).json({ success: true, message: "User successfully logged in!", token });
		} catch (err) {
			return res.status(500).json({ success: false, error: err instanceof Error ? err.message : "An internal server error occurred! Please try again later." });
		}
	}

	async getLoggedUserPublic(req: CustomRequest, res: Response) {
		try {
			if (!req.userId) {
				return res.status(401).json({ success: false, error: "Unauthenticated user!" });
			}

			const userPublic = await this.userService.getUserById(req.userId);

			if (!userPublic) {
				return res.status(401).json({ success: false, error: "User not found!" });
			}

			return res.status(200).json({ success: true, userPublic });
		} catch (err) {
			return res.status(500).json({ success: false, error: err instanceof Error ? err.message : "An internal server error occurred! Please try again later." });
		}
	}
}
