import { z } from "zod";

const email = z.string().trim().min(1, "Email is required.").email("Enter a valid email address.");
const password = z.string().min(8, "Password must be at least 8 characters.").max(72, "Password must be at most 72 characters.");

export const signInSchema = z.object({ email, password });
export const signUpSchema = signInSchema.extend({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(50, "Name must be at most 50 characters."),
  username: z.string().trim().min(3, "Username must be at least 3 characters.").max(20, "Username must be at most 20 characters.").regex(/^[a-zA-Z0-9_]+$/, "Use only letters, numbers, and underscores."),
});
export const authSchemas = { "sign-in": signInSchema, "sign-up": signUpSchema };
