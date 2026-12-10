import { NextRequest } from "next/server";
import { jwtVerify } from "jose";
import { Role, Permission } from "@/app/generated/prisma/client";

export type TokenUser = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
  image: string;
  permissions: Permission[];
};

// Returns the user from the auth-token cookie, or null if missing, fake or expired
export async function getUserFromRequest(
  req: NextRequest,
): Promise<TokenUser | null> {
  const authToken = req.cookies.get("auth-token");
  if (!authToken) {
    return null;
  }

  try {
    // Read the secret and convert it to bytes, which jose needs
    const signature = process.env.JOSE_JWT_SECRET;
    const signatureEncoded = new TextEncoder().encode(signature);

    // Verify the signature and expiry. Throws if the token is fake, changed or expired
    const { payload } = await jwtVerify(authToken.value, signatureEncoded);

    return payload as unknown as TokenUser;
  } catch (error) {
    console.error("Error verifying token:", error);
    return null;
  }
}
