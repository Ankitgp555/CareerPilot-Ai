import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/lib/db/mongoose";
import { getCurrentUserId } from "@/lib/auth/get-current-user";

import JobPosting from "@/models/JobPosting";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const searchParams = request.nextUrl.searchParams;

    const page = Number(searchParams.get("page") ?? "1");
    const limit = 10;
    const skip = (page - 1) * limit;

    const query: Record<string, unknown> = {
      isActive: true,
    };

    // TODO: Add search, location and jobType filters here

    const totalJobs = await JobPosting.countDocuments(query);

    const jobs = await JobPosting.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return NextResponse.json(
      {
        success: true,
        jobs,
        totalJobs,
        currentPage: page,
        totalPages: Math.ceil(totalJobs / limit),
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error("Fetch jobs error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch jobs.",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const userId = getCurrentUserId(request);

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

    const body = await request.json();

    const job = await JobPosting.create({
      ...body,
      createdBy: userId,
    });

    return NextResponse.json(
      {
        success: true,
        data: job,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error("Create job error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create job.",
      },
      {
        status: 500,
      }
    );
  }
}