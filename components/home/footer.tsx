import Link from "next/link";

export default function Footer() {
  const quickLinks = [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Jobs",
      href: "/jobs",
    },
    {
      label: "Login",
      href: "/login",
    },
    {
      label: "Register",
      href: "/register",
    },
  ];

  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold">
              CareerPilot AI
            </h3>

            <p className="mt-4 max-w-md leading-7 text-muted-foreground">
              An AI-powered career platform that helps you analyze your resume,
              discover jobs, manage applications, and prepare for interviews.
            </p>
          </div>

          <div className="md:justify-self-end">
            <h4 className="text-lg font-semibold">
              Quick Links
            </h4>

            <nav className="mt-4 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-12 border-t pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} CareerPilot AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}