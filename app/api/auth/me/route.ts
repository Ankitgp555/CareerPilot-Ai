import { NextRequest, NextResponse } from "next/server";
import { getCurrentUserId } from "@/lib/auth/get-current-user";

import { connectDB } from "@/lib/db/mongoose";
import User from "@/models/User";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const userId = getCurrentUserId(request);

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(user);

  } catch (error) {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }
}