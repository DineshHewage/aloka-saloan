import { NextRequest } from "next/server";
import { jwtVerify } from "jose";
import userJWTInfoSchema, { UserJWTInfo } from "@/dto/userJWTInfo";

// Returns the user from the auth-token cookie, or null if missing, fake or expired
export async function getUserFromRequest(
  req: NextRequest,
): Promise<UserJWTInfo | null> {
  const authToken = req.cookies.get("auth-token");
  if (!authToken) {
    return null;
  }
  const secret = process.env.JOSE_JWT_SECRET;
  if (!secret) {
    console.error("JOSE_JWT_SECRET is not set in .env");
    return null;
  }

  try {
    // Verify signature and expiry; only accept the algorithm we sign with
    const { payload } = await jwtVerify(
      authToken.value,
      new TextEncoder().encode(secret),
      { algorithms: ["HS256"] },
    );

    // Check the token's contents have the expected shape
    const parsed = userJWTInfoSchema.safeParse(payload);
    if (!parsed.success) {
      console.error("Token has unexpected contents:", parsed.error.issues);
      return null;
    }

    return parsed.data;
  } catch (error) {
    console.error("Error verifying token:", error);
    return null;
  }
}
