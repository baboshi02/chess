import z from "zod";

export const signInSchema = z.object({
  firstName: z
    .string()
    .min(5, "Atleast 5 characters")
    .max(13, "Atmost 13 characters"),
  lastName: z
    .string()
    .min(5, "Atleast 5 characters")
    .max(13, "Atmost 13 characters"),
  email: z.string().email().nonempty(),
  password: z
    .string()
    .min(5, "Atleast 5 characters")
    .max(13, "Atmost 13 characters"),
});

export type signInData = z.infer<typeof signInSchema>;
