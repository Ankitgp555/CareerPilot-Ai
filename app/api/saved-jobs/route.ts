import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import SavedJob from "@/models/SavedJob";
import { getCurrentUserId } from "@/lib/auth/get-current-user";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

      const userId = getCurrentUserId(req);
    if (!userId) {
      return Response.json(
        {
          message: "Please login first",
        },
        {
          status: 401,
        }
      );
    }

      if (!userId) {
          return NextResponse.json(
              { success: false, message: "Unauthorized" },
              { status: 401 }
          );
      }


    const { jobId } = await req.json();

    if (!jobId) {
      return NextResponse.json(
        {
          success: false,
          message: "Job ID required",
        },
        {
          status: 400,
        }
      );
    }

    const alreadySaved = await SavedJob.findOne({
      userId,
      jobId,
    });

    if (alreadySaved) {
      return NextResponse.json(
        {
          success: false,
          message: "Already saved",
        },
        {
          status: 409,
        }
      );
    }

    const savedJob = await SavedJob.create({
      userId,
      jobId,
    });

      return NextResponse.json(
          {
              success: true,
              message: "Job saved successfully.",
              data: savedJob,
          },
          {
              status: 201,
          }
      );
      
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      {
        status: 500,
      }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    await connectDB();

      const userId = getCurrentUserId(req);

      if (!userId) {
          return NextResponse.json(
              { success: false, message: "Unauthorized" },
              { status: 401 }
          );
      }


    const jobs = await SavedJob.find({
      userId,
    }).populate({
        path: "jobId",
        select:
            "title company location salary jobType applicationUrl logo createdAt",
    });
      return NextResponse.json({
          success: true,
          data: jobs,
      });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}