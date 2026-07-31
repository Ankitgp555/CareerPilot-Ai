import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import SavedJob from "@/models/SavedJob";
import { getCurrentUserId } from "@/lib/auth/get-current-user";

export async function DELETE(
  req: NextRequest,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  }
) {
  try {
    await connectDB();

    const userId = getCurrentUserId(req);

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const { id } = await params;

    const deleted = await SavedJob.findOneAndDelete({
      userId,
      jobId: id,
    });

    if (!deleted) {
      return NextResponse.json(
        {
          success: false,
          message: "Saved job not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Job removed from saved jobs.",
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error("Delete saved job error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong.",
      },
      {
        status: 500,
      }
    );
  }
}