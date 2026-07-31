import { connectDB } from "@/lib/db/mongoose";
import { getCurrentUserFromCookies } from "@/lib/auth/get-current-user-server";
import Resume from "@/models/Resume";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function ResumePage({
  params,
}: Props) {
  const { id } = await params;

    await connectDB();

    const user = await getCurrentUserFromCookies();

    const resume = await Resume.findOne({
        _id: id,
        user: user._id,
    }).lean();

  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-2xl font-bold">
            {resume.originalFileName}
          </h1>

          <p className="text-muted-foreground">
            Uploaded on{" "}
            {new Date(
              resume.uploadedAt
            ).toLocaleDateString()}
          </p>

        </div>

        <a
          href={resume.fileUrl}
          download
          className="rounded-md bg-black px-4 py-2 text-white"
        >
          Download
        </a>

      </div>

      <iframe
        src={resume.fileUrl}
        className="h-[900px] w-full rounded-lg border"
      />

    </div>
  );
}