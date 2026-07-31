import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/lib/db/mongoose";
import { analyzeATS } from "@/lib/services/ai/ats.service";

import Application from "@/models/Application";
import ATSAnalysis from "@/models/ATSAnalysis";
import ResumeAnalysis from "@/models/ResumeAnalysis";

import "@/models/Resume";
import "@/models/JobPosting";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;

    const application = await Application.findById(id)
      .populate("resume")
      .populate("jobId");

      const resumeAnalysis = await ResumeAnalysis.findOne({
          resume: application.resume._id,
      });

      if (!resumeAnalysis) {
          return NextResponse.json(
              {
                  message: "Resume has not been analyzed yet.",
              },
              {
                  status: 400,
              }
          );
      }

    if (!application) {
      return NextResponse.json(
        { message: "Application not found." },
        { status: 404 }
      );
    }

      const existingAnalysis = await ATSAnalysis.findOne({
          applicationId: application._id,
      });

      if (existingAnalysis) {
          return NextResponse.json({
              success: true,
              data: existingAnalysis,
              cached: true,
          });
      }

    const analysis = await analyzeATS({
      resumeText: resumeAnalysis.extractedText,
      job: {
        title: application.jobId.title,
        company: application.jobId.company,
        description: application.jobId.description,
        skills: application.jobId.skills,
        requirements: application.jobId.requirements,
      },
    });

      const savedAnalysis = await ATSAnalysis.create({
          userId: application.userId,
          applicationId: application._id,
          resumeId: application.resume._id,
          jobId: application.jobId._id,

          ...analysis,
      });

      return NextResponse.json({
          success: true,
          data: savedAnalysis,
          cached: false,
      });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to analyze ATS.",
      },
      {
        status: 500,
      }
    );
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;

    const analysis = await ATSAnalysis.findOne({
      applicationId: id,
    });

    return NextResponse.json({
      success: true,
      data: analysis,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to fetch ATS analysis.",
      },
      {
        status: 500,
      }
    );
  }
}