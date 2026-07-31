import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";

import { connectDB } from "@/lib/db/mongoose";
import { getCurrentUserFromCookies } from "@/lib/auth/get-current-user-server";

import Profile from "@/models/Profile";

import { profileSchema } from "@/lib/validations/profile";
import { initialProfile } from "@/components/profile/profile-types";

export async function GET() {
  try {
    await connectDB();

    const user = await getCurrentUserFromCookies();

    if (!user) {
      return NextResponse.json(
        {
          message: "Unauthorized.",
        },
        {
          status: 401,
        }
      );
    }

    const profile = await Profile.findOne({
      userId: user._id,
    }).lean();

    const profileData = {
      ...initialProfile,
      ...(profile ?? {}),
      email: user.email,
    };

    return NextResponse.json(
      {
        profile: profileData,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to fetch profile.",
      },
      {
        status: 500,
      }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();

    const user = await getCurrentUserFromCookies();

    if (!user) {
      return NextResponse.json(
        {
          message: "Unauthorized.",
        },
        {
          status: 401,
        }
      );
    }

    const body = profileSchema.parse(await req.json());

    const profile = await Profile.findOneAndUpdate(
      {
        userId: user._id,
      },
      {
        userId: user._id,

        // =========================
        // Personal Information
        // =========================

        fullName: body.fullName,
        phone: body.phone,
        dateOfBirth: body.dateOfBirth,
        gender: body.gender,
        address: body.address,
        city: body.city,
        country: body.country,

        // =========================
        // Professional Information
        // =========================

        currentRole: body.currentRole,
        desiredRole: body.desiredRole,
        currentCompany: body.currentCompany,
        yearsOfExperience:
          body.yearsOfExperience,
        employmentType:
          body.employmentType,
        highestQualification:
          body.highestQualification,
        preferredLocation:
          body.preferredLocation,
        noticePeriod: body.noticePeriod,

        // =========================
        // Professional Links
        // =========================

        linkedin: body.linkedin,
        github: body.github,
        portfolio: body.portfolio,
        leetcode: body.leetcode,
        hackerrank: body.hackerrank,
        otherLink: body.otherLink,

        // =========================
        // Skills
        // =========================

        skills: body.skills,
      },
      {
        upsert: true,
        runValidators: true,
        returnDocument: "after",
      }
    ).lean();

    const profileData = {
      ...initialProfile,
      ...(profile ?? {}),
      email: user.email,
    };

    return NextResponse.json(
      {
        message: "Profile updated successfully.",
        profile: profileData,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          message: "Validation failed.",
          errors: error.flatten().fieldErrors,
        },
        {
          status: 400,
        }
      );
    }

    console.error(error);

    return NextResponse.json(
      {
        message: "Internal server error.",
      },
      {
        status: 500,
      }
    );
  }
}