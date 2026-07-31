import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

import { connectDB } from "@/lib/db/mongoose";
import User from "@/models/User";

export async function adminOnly(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  if (!token) {
    throw new Error("Unauthorized");
  }

  const decoded = jwt.verify(
    token,
    process.env.JWT_SECRET!
  ) as {
    userId: string;
  };

  await connectDB();

  const user = await User.findById(decoded.userId);

  if (!user) {
    throw new Error("User not found");
  }

  if (user.role !== "admin") {
    throw new Error("Forbidden");
  }

  return user;
}