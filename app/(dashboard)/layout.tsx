import type { ReactNode } from "react";

import { connectDB } from "@/lib/db/mongoose";
import { getCurrentUserFromCookies } from "@/lib/auth/get-current-user-server";

import User from "@/models/User";

import DashboardShell from "@/components/dashboard/dashboard-shell";

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  await connectDB();

  const userId = await getCurrentUserFromCookies();

  const user = await User.findById(userId)
    .select("name email")
    .lean();

  return (
    <DashboardShell
      user={{
        name: user?.name ?? "",
        email: user?.email ?? "",
      }}
    >
      {children}
    </DashboardShell>
  );
}