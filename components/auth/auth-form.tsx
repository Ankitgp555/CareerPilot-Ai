"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { appToast } from "@/lib/toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

type AuthFormProps = {
  type: "login" | "register";
};

type FormData = {
  name?: string;
  email: string;
  password: string;
};

export default function AuthForm({
  type,
}: AuthFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const [loading, setLoading] = useState(false);

  async function onSubmit(data: FormData) {
    setLoading(true);

    try {
      const response = await fetch(`/api/auth/${type}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        appToast.error(result.message);
        return;
      }

      appToast.success(result.message);

      window.location.href =
        type === "login" ? "/dashboard" : "/login";
    } catch {
      appToast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      {type === "register" && (
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor="name">
            Full Name
          </FieldLabel>

          <FieldContent>
            <Input
              id="name"
              placeholder="John Doe"
              aria-invalid={!!errors.name}
              {...register("name", {
                required: "Full name is required",
              })}
            />

            <FieldError
              errors={[
                errors.name
                  ? { message: errors.name.message }
                  : undefined,
              ]}
            />
          </FieldContent>
        </Field>
      )}

      <Field data-invalid={!!errors.email}>
        <FieldLabel htmlFor="email">
          Email Address
        </FieldLabel>

        <FieldContent>
          <Input
            id="email"
            type="email"
            placeholder="john@example.com"
            aria-invalid={!!errors.email}
            {...register("email", {
              required: "Email is required",
            })}
          />

          <FieldError
            errors={[
              errors.email
                ? { message: errors.email.message }
                : undefined,
            ]}
          />
        </FieldContent>
      </Field>

      <Field data-invalid={!!errors.password}>
        <FieldLabel htmlFor="password">
          Password
        </FieldLabel>

        <FieldContent>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            aria-invalid={!!errors.password}
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 8,
                message:
                  "Password must be at least 8 characters",
              },
            })}
          />

          <FieldError
            errors={[
              errors.password
                ? {
                    message:
                      errors.password.message,
                  }
                : undefined,
            ]}
          />
        </FieldContent>
      </Field>

      <Button
        type="submit"
        disabled={loading}
        className="w-full"
      >
        {loading
          ? "Please wait..."
          : type === "login"
            ? "Sign In"
            : "Create Account"}
      </Button>
    </form>
  );
}