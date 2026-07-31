import Link from "next/link";

import AuthForm from "@/components/auth/auth-form";

export default function LoginPage() {
  return (
    <section className="container mx-auto flex min-h-[70vh] items-center justify-center px-6 py-16">
      <div className="w-full max-w-md rounded-2xl border bg-background p-8 shadow-sm">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back
          </h1>

          <p className="mt-3 text-muted-foreground">
            Sign in to continue your career journey.
          </p>
        </div>

        <AuthForm type="login" />

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="font-medium text-primary hover:underline"
          >
            Create one
          </Link>
        </p>
      </div>
    </section>
  );
}