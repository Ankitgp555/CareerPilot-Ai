import { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { getCurrentUserFromCookies } from "@/lib/auth/get-current-user-server";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getCurrentUserFromCookies();

  if (!user) {
    redirect("/login");
  }

  if (user.role !== "admin") {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="flex">
        <aside className="w-64 border-r bg-background p-6">
          <h2 className="mb-8 text-2xl font-bold">
            CareerPilot Admin
          </h2>

          <nav className="space-y-4">
            <Link
              href="/admin/dashboard"
              className="block rounded-lg p-2 hover:bg-muted"
            >
              Dashboard
            </Link>

            <Link
              href="/admin/jobs"
              className="block rounded-lg p-2 hover:bg-muted"
            >
              Jobs
            </Link>

            <Link
              href="/admin/users"
              className="block rounded-lg p-2 hover:bg-muted"
            >
              Users
            </Link>
            
          </nav>
        </aside>

        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}