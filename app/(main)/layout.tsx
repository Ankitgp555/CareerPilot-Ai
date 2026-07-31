import type { Metadata } from "next";
import type { ReactNode } from "react";

import Footer from "@/components/home/footer";
import Navbar from "@/components/home/navbar";

export const metadata: Metadata = {
  title: "CareerPilot AI",
  description:
    "AI-powered career platform for resume analysis, job discovery, application management, and interview preparation.",
};

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({
  children,
}: MainLayoutProps) {
  return (
    <>
      <Navbar />

      <main className="min-h-[calc(100vh-80px)]">
        {children}
      </main>

      <Footer />
    </>
  );
}