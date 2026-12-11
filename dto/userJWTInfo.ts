// This describe what a valid login token must contain
import { Permission, Role } from "@/app/generated/prisma/client";
import z from "zod";

const userJWTInfoSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
  role: z.enum(Role),
  image: z.string().optional(),
  permissions: z.array(z.enum(Permission)),
});

export type UserJWTInfo = z.infer<typeof userJWTInfoSchema>;

export default userJWTInfoSchema;
