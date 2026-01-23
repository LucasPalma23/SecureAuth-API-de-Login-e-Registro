import prisma from "../prisma/prismaClient";
import { CreateUserSchemaDTO } from "../schemas/userSchema";

export class UserModel {
  async createUser(data: CreateUserSchemaDTO) {
    return await prisma.user.create({ data });
  }

  async findByEmail(email: string) {
    return await prisma.user.findUnique({ where: { email } });
  }

  async attemptsCount(id: string, attempts: number, blocked: boolean) {
    return await prisma.user.update({ where: { id }, data: { attempts, blocked } });
  }

  async getUserById(id: string) {
    return await prisma.user.findUnique({ where: { id } });
  }

  async getAllUsers() {
    return await prisma.user.findMany();
  }
}
