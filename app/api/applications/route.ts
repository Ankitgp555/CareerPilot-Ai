import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/lib/db/mongoose";
import { getCurrentUserFromCookies } from "@/lib/auth/get-current-user-server";
import { createApplicationSchema } from "@/lib/validations/application";
import Resume from "@/models/Resume";
import Application from "@/models/Application";
import JobPosting from "@/models/JobPosting";

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    // Logged-in user
    const user = await getCurrentUserFromCookies();

    if (!user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    // Request body
    const body = await request.json();

    const result = createApplicationSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          message: "Invalid request",
          errors: result.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { jobId, resumeId } = result.data;

    const resume = await Resume.findOne({
      _id: resumeId,
      user: user._id,
    });

    if (!resume) {
      return NextResponse.json(
        {
          message: "Resume not found.",
        },
        {
          status: 404,
        }
      );
    }

    // Find job
    const job = await JobPosting.findById(jobId);

    if (!job) {
      return NextResponse.json(
        { message: "Job not found" },
        { status: 404 }
      );
    }

    // Already applied?
    const alreadyApplied = await Application.findOne({
      userId: user._id,
      jobId,
    });

    if (alreadyApplied) {
      return NextResponse.json(
        {
          message: "You have already applied for this job.",
        },
        {
          status: 409,
        }
      );
    }

    // Create application
    const application = await Application.create({
      userId: user._id,

      jobId,

      resume: resume._id,

      company: job.company,

      jobTitle: job.title,

      status: "Applied",

      appliedDate: new Date(),
    });

    return NextResponse.json(
      {
        message: "Application created successfully.",
        application,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}

export async function GET() {
  try {
    await connectDB();

    const user = await getCurrentUserFromCookies();

    if (!user) {
      return NextResponse.json(
        {
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const applications = await Application.find({
      userId: user._id,
    }).sort({
      appliedDate: -1,
    });

    return NextResponse.json(
      {
        applications,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}