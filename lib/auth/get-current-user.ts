import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export function getCurrentUserId(request: NextRequest): string | null {
  const token = request.cookies.get("token")?.value;

  if (!token) {
    return null;
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
      userId: string;
    };

    return decoded.userId;
  } catch {
    return null;
  }
}