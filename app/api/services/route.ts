import { Permission } from "@/app/generated/prisma/enums";
import { getUserFromRequest } from "@/utils/authentication";
import { hasPermission } from "@/utils/permission";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const user = await getUserFromRequest(req);
  if (!user) {
    return NextResponse.json({ message: "Not logged in" }, { status: 401 });
  }

  if (!hasPermission(user, Permission.READ_SERVICE)) {
    return NextResponse.json(
      { message: "You do not have permission to read user data" },
      { status: 403 },
    );
  }
  //return NextResponse.json({ services: [] }); // replace with the real query
  return NextResponse.json({ message: "Hello from the auth route" });
}
