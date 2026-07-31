import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

import { connectDB } from "@/lib/db/mongoose";
import { getCurrentUserFromCookies } from "@/lib/auth/get-current-user-server";
import Application from "@/models/Application";

type Params = Promise<{
  id: string;
}>;

export async function PATCH(
  request: NextRequest,
  { params }: { params: Params }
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

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid application id." },
        { status: 400 }
      );
    }

    const { notes } = await request.json();

    if (typeof notes !== "string") {
      return NextResponse.json(
        { message: "Notes must be a string." },
        { status: 400 }
      );
    }

    if (notes.length > 1000) {
      return NextResponse.json(
        {
          message:
            "Notes cannot exceed 1000 characters.",
        },
        { status: 400 }
      );
    }

    const application =
      await Application.findOne({
        _id: id,
        userId: user._id,
      });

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

    application.notes = notes.trim();

    await application.save();

      return NextResponse.json(
          {
              message: "Notes updated successfully.",
              notes: application.notes,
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