import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

import { connectDB } from "@/lib/db/mongoose";
import User from "@/models/User";

export async function getCurrentUserFromCookies() {
  const cookieStore = await cookies();

  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as {
      userId: string;
    };

    await connectDB();

    const user = await User.findById(decoded.userId).lean();

    return user;
  } catch {
    return null;
  }
}