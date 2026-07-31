import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/lib/db/mongoose";

import { generateMoreQuestions } from "@/lib/services/ai/generate-more-questions.service";

import Application from "@/models/Application";
import ResumeAnalysis from "@/models/ResumeAnalysis";
import InterviewQuestion from "@/models/InterviewQuestion";

import "@/models/Resume";
import "@/models/JobPosting";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;

    const body = await request.json();

    const { category } = body;

    if (
      !["technical", "behavioral", "hr"].includes(category)
    ) {
      return NextResponse.json(
        {
          message: "Invalid category.",
        },
        {
          status: 400,
        }
      );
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
          message: "Resume analysis not found.",
        },
        {
          status: 404,
        }
      );
    }

    const interview = await InterviewQuestion.findOne({
      applicationId: id,
    });

    if (!interview) {
      return NextResponse.json(
        {
          message: "Interview questions not found.",
        },
        {
          status: 404,
        }
      );
    }

    const result = await generateMoreQuestions({
      category,
      resumeText: resumeAnalysis.extractedText,
      job: {
        title: application.jobId.title,
        company: application.jobId.company,
        description: application.jobId.description,
        skills: application.jobId.skills,
        requirements: application.jobId.requirements,
      },
    });

    switch (category) {
      case "technical":
        interview.technicalQuestions.push(...result.questions);
        break;

      case "behavioral":
        interview.behavioralQuestions.push(...result.questions);
        break;

      case "hr":
        interview.hrQuestions.push(...result.questions);
        break;
    }

    await interview.save();

    return NextResponse.json({
      success: true,
      data: interview,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to generate more questions.",
      },
      {
        status: 500,
      }
    );
  }
}