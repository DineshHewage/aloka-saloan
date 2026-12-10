import { PrismaClient, Prisma, Role } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { hash } from "bcryptjs";
import { ROLE_PERMISSIONS } from "@/utils/permission";

import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

// Read the admin password from the .env file
const adminPassword = process.env.ADMIN_SEED_PASSWORD;
if (!adminPassword) {
  throw new Error("ADMIN_PASSWORD is not defined in the .env file");
}

const userData: Prisma.UserCreateInput[] = [
  {
    email: "omal@gmail.com",
    firstName: "Omal",
    lastName: "Khan",
    password: adminPassword,
    role: Role.ADMIN,
    permissions: ROLE_PERMISSIONS[Role.ADMIN],
  },
];

export async function main() {
  for (const u of userData) {
    await prisma.user.create({
      data: { ...u, password: await hash(u.password, 12) },
    }); // store only the hash
  }
}

main();
