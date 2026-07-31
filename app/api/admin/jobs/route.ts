import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/lib/db/mongoose";
import { getCurrentUserId } from "@/lib/auth/get-current-user";

import { createJobPosting, getAllJobPostings } from "@/lib/services/job-posting.service";
import { jobPostingSchema } from "@/lib/validations/job-posting";
import { adminOnly } from "@/lib/auth/admin-only";

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const admin = await adminOnly(request);

    const body = await request.json();

    const data = jobPostingSchema.parse(body);

    const job = await createJobPosting({
      ...data,
      createdBy: admin._id,
    });

    return NextResponse.json(job);

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      {
        message: "Unable to create job",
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

    const jobs = await getAllJobPostings();

    return NextResponse.json(jobs);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to fetch jobs" },
      { status: 500 }
    );
  }
}