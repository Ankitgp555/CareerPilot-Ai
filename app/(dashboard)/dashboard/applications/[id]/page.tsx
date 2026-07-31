import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

import { connectDB } from "@/lib/db/mongoose";
import { getCurrentUserFromCookies } from "@/lib/auth/get-current-user-server";
import ATSAnalysis from "@/components/applications/ats-analysis";

import Application from "@/models/Application";
import InterviewQuestions from "@/components/applications/interview-questions";
import CoverLetter from "@/components/applications/cover-letter";
import ApplicationNotes from "@/components/applications/application-notes";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function ApplicationDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connectDB();

  const user = await getCurrentUserFromCookies();

  if (!user) {
    notFound();
  }

  const { id } = await params;

  const application = await Application.findOne({
    _id: id,
    userId: user._id,
  }).populate("resume");

  if (!application) {
    notFound();
  }

  const statusColors: Record<string, string> = {
    Applied:
      "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    Interview:
      "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300",
    Offer:
      "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
    Rejected:
      "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
    Withdrawn:
      "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  };

  return (
    <div className="space-y-8">
      <Link
        href="/dashboard/applications"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Applications
      </Link>

      <div className="space-y-3">
        <h1 className="text-4xl font-bold tracking-tight">
          {application.company}
        </h1>

        <p className="text-xl text-muted-foreground">
          {application.jobTitle}
        </p>

        <span
          className={`inline-flex w-fit rounded-full px-3 py-1 text-sm font-medium ${
            statusColors[application.status] ??
            "bg-gray-100 text-gray-700"
          }`}
        >
          {application.status}
        </span>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Application Details</CardTitle>
        </CardHeader>

        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
          <div>
            <p className="text-sm text-muted-foreground">
              Status
            </p>

            <p className="mt-1 font-medium">
              {application.status}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Applied Date
            </p>

            <p className="mt-1 font-medium">
              {new Date(
                application.appliedDate
              ).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Resume Used
            </p>

            <p className="mt-1 font-medium">
              {application.resume?.originalFileName}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Last Updated
            </p>

            <p className="mt-1 font-medium">
              {new Date(
                application.updatedAt
              ).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notes</CardTitle>
        </CardHeader>

        <CardContent>
          <ApplicationNotes
            applicationId={application._id.toString()}
            initialNotes={application.notes ?? ""}
          />
        </CardContent>
      </Card>

      <ATSAnalysis applicationId={application._id.toString()} />

      <InterviewQuestions
        applicationId={application._id.toString()}
      />
      
      <CoverLetter
        applicationId={application._id.toString()}
      />
    </div>
  );
}