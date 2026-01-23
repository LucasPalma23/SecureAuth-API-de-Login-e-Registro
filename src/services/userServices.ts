import { map } from "zod";
import { UserModel } from "../models/userModel";
import { CreateUserSchemaDTO } from "../schemas/userSchema";
import { comparePassword, hashPassowrd } from "../utils/hash";
import { generateTokenUserPublic } from "../utils/jwt";

export class UserService {
  private userModel = new UserModel();

  async createUser(data: CreateUserSchemaDTO) {
    const existingEmail = await this.userModel.findByEmail(data.email);

    if (existingEmail) {
      throw new Error("Email is not available");
    }

    const hashedPassword = await hashPassowrd(data.password);

    const user = await this.userModel.createUser({ ...data, password: hashedPassword });

    return user;
  }

  async loginUser(email: string, password: string) {
    const user = await this.userModel.findByEmail(email);

    if (!user) {
      throw new Error("Incorrect credentials!");
    }

    const isMatch = await comparePassword(password, user.password);

    if (!isMatch && user.attempts < 3) {
      const attemptsCount = user.attempts + 1;
      await this.userModel.attemptsCount(user.id, attemptsCount, false);

      throw new Error(`Incorrect credentials! You tried ${attemptsCount} times, 3 attempts will result in your account being blocked.`);
    } else if (!isMatch && user.attempts == 3) {
      await this.userModel.attemptsCount(user.id, user.attempts, true)
      throw new Error("Account blocked.");
    }

    const token = generateTokenUserPublic(user.id);

    if (token && user.blocked != true) {
      const attempts = 0;
      await this.userModel.attemptsCount(user.id, attempts, false);
    } else {
      throw new Error("Account blocked.");
    }


    return token;
  }

  async getUserById(userId: string) {
    const user = await this.userModel.getUserById(userId);
    const allUsers = await this.userModel.getAllUsers();

    if (!user) {
      throw new Error("Invalid user!");
    }

    if (user.role == "admin") {
      return allUsers
    } else {
      return user;
    }

  }
}
