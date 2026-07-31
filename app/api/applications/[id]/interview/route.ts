import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/lib/db/mongoose";

import { generateInterviewQuestions } from "@/lib/services/ai/interview.service";

import Application from "@/models/Application";
import ResumeAnalysis from "@/models/ResumeAnalysis";
import InterviewQuestion from "@/models/InterviewQuestion";

import "@/models/Resume";
import "@/models/JobPosting";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;

    const interview = await InterviewQuestion.findOne({
      applicationId: id,
    });

    return NextResponse.json({
      success: true,
      data: interview,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to fetch interview questions.",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;

    const existing = await InterviewQuestion.findOne({
      applicationId: id,
    });

    if (existing) {
      return NextResponse.json({
        success: true,
        data: existing,
        cached: true,
      });
    }

    const application = await Application.findById(id)
      .populate("resume")
      .populate("jobId");

    if (!application) {
      return NextResponse.json(
        {
          message: "Application not found.",
        },
        {
          status: 404,
        }
      );
    }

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

    const interview = await generateInterviewQuestions({
      resumeText: resumeAnalysis.extractedText,
      job: {
        title: application.jobId.title,
        company: application.jobId.company,
        description: application.jobId.description,
        skills: application.jobId.skills,
        requirements: application.jobId.requirements,
      },
    });

    const savedInterview = await InterviewQuestion.create({
      userId: application.userId,
      applicationId: application._id,
      resumeId: application.resume._id,
      jobId: application.jobId._id,

      ...interview,
    });

    return NextResponse.json({
      success: true,
      data: savedInterview,
      cached: false,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to generate interview questions.",
      },
      {
        status: 500,
      }
    );
  }
}