import { z } from "zod";

export const signInSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Se requiere email")
    .email("Por favor ingrese un Email valido"),
  password: z.string().min(1, "Se requiere contraseña"),
  keepLoggedIn: z.boolean().optional(),
});

export type SignInFormData = z.infer<typeof signInSchema>;
