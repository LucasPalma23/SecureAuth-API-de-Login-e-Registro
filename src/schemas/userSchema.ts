import { z } from "zod";

export const CreateUserSchema = z.object({
  username: z.string(),
  email: z.email(),
  password: z.string().min(8),
  role: z.string().default("user")
});

export type CreateUserSchemaDTO = z.infer<typeof CreateUserSchema>

export const LoginUserSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
})

export type LoginUserSchemaDTO = z.infer<typeof LoginUserSchema>
