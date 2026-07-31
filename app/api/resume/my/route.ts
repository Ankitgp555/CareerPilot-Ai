import { NextRequest, NextResponse } from "next/server";
import { getCurrentUserId } from "@/lib/auth/get-current-user";

import { connectDB } from "@/lib/db/mongoose";
import Resume from "@/models/Resume";

export async function GET(request: NextRequest) {

    try {

        await connectDB();

        const userId = getCurrentUserId(request);

        const resumes = await Resume.find({
            user: userId,
        }).sort({
            uploadedAt: -1,
        });

return NextResponse.json(resumes);

    } catch {

        return NextResponse.json(
            {
                message:"Server Error",
            },
            {
                status:500,
            }
        );

    }

}