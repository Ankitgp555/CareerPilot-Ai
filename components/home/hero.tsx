import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 via-background to-background" />

      <div className="absolute left-0 top-0 -z-10 h-48 w-48 rounded-full bg-primary/10 blur-3xl sm:h-72 sm:w-72" />

      <div className="absolute bottom-0 right-0 -z-10 h-48 w-48 rounded-full bg-primary/10 blur-3xl sm:h-72 sm:w-72" />

      <div className="container mx-auto flex max-w-7xl flex-col items-center px-4 pb-16 pt-12 text-center sm:px-6 sm:pb-20 sm:pt-16 lg:pb-24">
        <span className="rounded-full border bg-background px-3 py-1 text-xs font-medium sm:px-4 sm:text-sm">
          AI-Powered Career Platform
        </span>

        <h1 className="mt-6 max-w-5xl text-4xl font-bold tracking-tight sm:mt-8 sm:text-5xl md:text-6xl lg:text-7xl">
          Land Your Dream Job Faster with{" "}
          <span className="text-primary">
            CareerPilot AI
          </span>
        </h1>

        <p className="mt-6 max-w-3xl text-base leading-7 text-muted-foreground sm:mt-8 sm:text-lg sm:leading-8 md:text-xl">
          Analyze your resume, discover relevant jobs,
          manage your job applications, and prepare for
          interviews—all in one intelligent platform.
        </p>

        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:mt-12 sm:w-auto sm:flex-row sm:gap-4">
          <Link
            href="/register"
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
          >
            Get Started
          </Link>

          <Link
            href="/jobs"
            className="inline-flex items-center justify-center rounded-md border bg-background px-4 py-2 transition-colors hover:bg-muted"
          >
            Browse Jobs
          </Link>
        </div>
      </div>
    </section>
  );
}