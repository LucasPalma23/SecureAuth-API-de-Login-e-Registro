import bcrypt from "bcrypt";

export const hashPassowrd = async (password: string) => {
  return await bcrypt.hash(password, 10);
}

export const comparePassword = async (password: string, hashed: string) => {
  return await bcrypt.compare(password, hashed);
}
