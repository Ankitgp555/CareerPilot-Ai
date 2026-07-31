import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 w-full items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-10 xl:px-14">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2"
        >
          <Image
            src="/images/logo.png"
            alt="CareerPilot AI"
            width={52}
            height={52}
            priority
            className="h-10 w-10 shrink-0 rounded-xl sm:h-[52px] sm:w-[52px] sm:rounded-2xl"
          />

          <div className="min-w-0">
            <h1 className="mt-0.5 whitespace-nowrap text-lg font-bold leading-none tracking-tight sm:text-2xl">
              CareerPilot AI
            </h1>

            <p className="mt-0.5 hidden text-sm text-muted-foreground sm:block">
              AI Career Platform
            </p>
          </div>
        </Link>

        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <Link
            href="/login"
            className="rounded-md px-2 py-2 text-sm font-medium transition-colors hover:bg-muted sm:px-4"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 sm:px-5 sm:py-2.5"
          >
            <span className="sm:hidden">Start</span>
            <span className="hidden sm:inline">
              Get Started
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}