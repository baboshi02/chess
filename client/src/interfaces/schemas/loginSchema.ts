import z from "zod";

export const logInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(5, "Password must be 5 or more characters")
    .max(13, "Password must be less than 13 characters")
    .nonempty(),
});

export type logInData = z.infer<typeof logInSchema>;
