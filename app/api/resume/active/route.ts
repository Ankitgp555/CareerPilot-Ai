import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/lib/db/mongoose";
import { getCurrentUserId } from "@/lib/auth/get-current-user";

import Resume from "@/models/Resume";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const userId = getCurrentUserId(request);

    const resume = await Resume.findOne({
      user: userId,
      isActive: true,
    }).populate("analysis");

    if (!resume) {
      return NextResponse.json(
        {
          message: "No active resume found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json(resume);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Server Error",
      },
      {
        status: 500,
      }
    );
  }
}