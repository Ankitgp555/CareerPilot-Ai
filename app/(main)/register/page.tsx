import Link from "next/link";

import AuthForm from "@/components/auth/auth-form";

export default function RegisterPage() {
  return (
    <section className="container mx-auto flex min-h-[70vh] items-center justify-center px-6 py-16">
      <div className="w-full max-w-md rounded-2xl border bg-background p-8 shadow-sm">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight">
            Create your account
          </h1>

          <p className="mt-3 text-muted-foreground">
            Start your career journey with CareerPilot AI.
          </p>
        </div>

        <AuthForm type="register" />

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-primary hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
}