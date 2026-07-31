import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/lib/db/mongoose";
import { adminOnly } from "@/lib/auth/admin-only";

import JobPosting from "@/models/JobPosting";

import { jobPostingSchema } from "@/lib/validations/job-posting";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await context.params;

    const job = await JobPosting.findById(id);

    if (!job) {
      return NextResponse.json(
        { message: "Job not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(job);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to fetch job" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    await adminOnly(request);

    const { id } = await context.params;

    const body = await request.json();

    const data = jobPostingSchema.parse(body);

    const updatedJob = await JobPosting.findByIdAndUpdate(
      id,
      data,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedJob) {
      return NextResponse.json(
        { message: "Job not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(updatedJob);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to update job",
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    await adminOnly(request);

    const { id } = await context.params;

    const deletedJob = await JobPosting.findByIdAndDelete(id);

    if (!deletedJob) {
      return NextResponse.json(
        {
          message: "Job not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      message: "Job deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to delete job",
      },
      {
        status: 500,
      }
    );
  }
}