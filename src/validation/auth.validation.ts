import { z } from "zod";

const registerFieldsSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().toLowerCase().email("Invalid email"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(50, "Password is too long"),
});

const registerRoleSchema = z.enum(["PLAYER", "OWNER"]);

const registerSchema = registerFieldsSchema.extend({
  role: registerRoleSchema.default("PLAYER"),
});

const registerFormSchema = registerFieldsSchema.extend({
  role: registerRoleSchema,
});

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});

export const authValidation = {
  registerSchema,
  registerFormSchema,
  loginSchema,
};

export type LoginCredentials = z.infer<typeof loginSchema>;
export type RegisterCredentials = z.infer<typeof registerSchema>;