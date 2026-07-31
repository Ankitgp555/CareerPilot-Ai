"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

import {
  LayoutDashboard,
  FileText,
  BriefcaseBusiness,
  Bookmark,
  ClipboardList,
  User,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const menuItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Resume",
    href: "/dashboard/resume",
    icon: FileText,
  },
  {
    name: "Jobs",
    href: "/dashboard/jobs",
    icon: BriefcaseBusiness,
  },
  {
    name: "Saved Jobs",
    href: "/dashboard/saved-jobs",
    icon: Bookmark,
  },
  {
    name: "Applications",
    href: "/dashboard/applications",
    icon: ClipboardList,
  },
  {
    name: "Profile",
    href: "/dashboard/profile",
    icon: User,
  },
];

export default function Sidebar({
  open,
  onClose,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Overlay */}
      <div
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 lg:hidden",
          open
            ? "opacity-100"
            : "pointer-events-none opacity-0"
        )}
      />

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r bg-white shadow-xl transition-transform duration-300 ease-in-out",
          open ? "translate-x-0" : "-translate-x-full",
          "lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:shadow-none"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-5">
          <Link
            href="/dashboard"
            className="flex items-center gap-2"
          >
            <Image
              src="/images/logo.png"
              alt="CareerPilot AI"
              width={44}
              height={44}
              priority
              className="rounded-xl"
            />

            <div>
              <h1 className="text-lg font-bold leading-none tracking-tight">
                CareerPilot AI
              </h1>

              <p className="mt-1 text-xs text-muted-foreground">
                AI Career Platform
              </p>
            </div>
          </Link>

          <button
            onClick={onClose}
            className="rounded-lg p-2 transition-colors hover:bg-slate-100 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 p-4">
          {menuItems.map((item) => {
            const Icon = item.icon;

            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" &&
                pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                  active
                    ? "bg-blue-50 text-blue-600 shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 transition-colors",
                    active
                      ? "text-blue-600"
                      : "text-slate-400 group-hover:text-slate-700"
                  )}
                />

                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t px-6 py-4">
          <p className="text-xs text-slate-400">
            CareerPilot AI v1.0
          </p>
        </div>
      </aside>
    </>
  );
}