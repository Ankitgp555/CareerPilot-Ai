import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import cloudinary from "@/lib/cloudinary";
import { Readable } from "stream";
import { getCurrentUserId } from "@/lib/auth/get-current-user";
import ResumeAnalysis from "@/models/ResumeAnalysis";

import { analyzeResumeFile } from "@/lib/services/resume-analysis.service";

import { analyzeResume } from "@/lib/ai/ai";

import { connectDB } from "@/lib/db/mongoose";
import Resume from "@/models/Resume";

export async function POST(request: NextRequest) {

  let resume: any = null;
  try {
    await connectDB();

    // Check authentication
    const userId = getCurrentUserId(request);

    // Read uploaded file
    const formData = await request.formData();
    const file = formData.get("resume") as File;

    if (!file) {
      return NextResponse.json(
        { message: "Resume is required" },
        { status: 400 }
      );
    }

    if (file.type !== "application/pdf") {
      return NextResponse.json(
        { message: "Only PDF files are allowed" },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Create unique filename
    const uniqueFileName = `${crypto.randomUUID()}-${file.name}`;

    const uploadResult = await new Promise<any>((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "careerpilot/resumes",
          resource_type: "raw",
          public_id: uniqueFileName,
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        }
      );

  Readable.from(buffer).pipe(uploadStream);
});

// console.log("Cloudinary Upload Result:", uploadResult);


    // Save resume in MongoDB
    resume = await Resume.create({
      user: userId,

      fileName: uniqueFileName,

      originalFileName: file.name,

      fileUrl: uploadResult.secure_url,

      publicId: uploadResult.public_id,

      isActive: true,
    });

    // Extract resume text
    const { text } = await analyzeResumeFile(resume._id.toString());

    // console.log("Text received in upload route:", text?.length);

    // Analyze with Gemini
    const aiResult = await analyzeResume(text);

    // Save analysis
    const analysis = await ResumeAnalysis.findOneAndUpdate(
      {
        resume: resume._id,
      },
      {
        extractedText: text,
        atsScore: aiResult.atsScore,
        strengths: aiResult.strengths,
        weaknesses: aiResult.weaknesses,
        missingSkills: aiResult.missingSkills,
        grammar: aiResult.grammar,
        professionalism: aiResult.professionalism,
        suggestions: aiResult.suggestions,
      },
      {
        upsert: true,
        returnDocument: "after",
        runValidators: true,
      }
    );

    // Link analysis to resume
    resume.analysis = analysis._id;
    await resume.save();

    // Make all previous resumes inactive
    await Resume.updateMany(
      {
        user: userId,
        _id: { $ne: resume._id },
        isActive: true,
      },
      {
        isActive: false,
      }
    );

    // Make current resume active
    resume.isActive = true;
    await resume.save();
    
    return NextResponse.json(
      {
        success: true,
        message: "Resume uploaded and analyzed successfully.",
        resume,
        analysis,
      },
      {
        status: 201,
      }
    );

  } catch (error) {
    console.error(error);

    // Delete MongoDB resume if created
    if (resume) {
      try {
        if (resume.publicId) {
          await cloudinary.uploader.destroy(resume.publicId, {
            resource_type: "raw",
          });
        }

        await Resume.findByIdAndDelete(resume._id);

        await ResumeAnalysis.deleteOne({
          resume: resume._id,
        });
      } catch (cleanupError) {
        console.error("Resume cleanup failed:", cleanupError);
      }
    }

    return NextResponse.json(
      {
        message: "Upload Failed. AI analysis could not be completed.",
      },
      {
        status: 500,
      }
    );
  }
}