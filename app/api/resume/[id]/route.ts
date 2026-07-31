import { NextRequest, NextResponse } from "next/server";

import cloudinary from "@/lib/cloudinary";
import { connectDB } from "@/lib/db/mongoose";
import { getCurrentUserFromCookies } from "@/lib/auth/get-current-user-server";

import Resume from "@/models/Resume";
import ResumeAnalysis from "@/models/ResumeAnalysis";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const user = await getCurrentUserFromCookies();

    if (!user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    const resume = await Resume.findOne({
      _id: id,
      user: user._id,
    });

    if (!resume) {
      return NextResponse.json(
        { message: "Resume not found" },
        { status: 404 }
      );
    }

    // Delete PDF from Cloudinary
    if (resume.publicId) {
      const result = await cloudinary.uploader.destroy(
        resume.publicId,
        {
          resource_type: "raw",
        }
      );

      // console.log("Cloudinary delete:", result);
    }

    const wasActive = resume.isActive;

    // Delete associated analysis
    await ResumeAnalysis.deleteOne({
      resume: resume._id,
    });

    // Delete resume
    await resume.deleteOne();

    // If active resume deleted, activate another one
    if (wasActive) {
      const nextResume = await Resume.findOne({
        user: user._id,
      }).sort({
        uploadedAt: -1,
      });

      if (nextResume) {
        await Resume.updateOne(
          { _id: nextResume._id },
          {
            $set: {
              isActive: true,
            },
          }
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: "Resume deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to delete resume",
      },
      {
        status: 500,
      }
    );
  }
}

// GET Resume Details
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const user = await getCurrentUserFromCookies();

    if (!user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    const resume = await Resume.findOne({
      _id: id,
      user: user._id,
    });

    if (!resume) {
      return NextResponse.json(
        { message: "Resume not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(resume);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to fetch resume.",
      },
      {
        status: 500,
      }
    );
  }
}