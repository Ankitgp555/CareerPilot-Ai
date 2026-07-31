"use client";

import { useId } from "react";
import { Copy, ExternalLink } from "lucide-react";

import { IconButton } from "@/components/ui/icon-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { appToast } from "@/lib/toast";
import { cn } from "@/lib/utils";

interface ProfileFieldProps {
  label: string;
  value: string | number;

  editable?: boolean;

  type?:
    | "text"
    | "email"
    | "number"
    | "tel"
    | "url"
    | "date";

  fieldType?: "input" | "textarea" | "select";

  options?: string[];

  placeholder?: string;

  multiline?: boolean;

  rows?: number;

  copyable?: boolean;

  external?: boolean;

  disabled?: boolean;

  className?: string;

  onChange?: (value: string) => void;
}

export default function ProfileField({
  label,
  value,
  editable = false,
  type = "text",
  fieldType = "input",
  options = [],
  placeholder = "",
  multiline = false,
  rows = 4,
  copyable = false,
  external = false,
  disabled = false,
  className,
  onChange,
}: ProfileFieldProps) {
  const inputId = useId();

  const displayValue =
    value === "" ||
    value === null ||
    value === undefined
      ? ""
      : String(value);

  async function handleCopy() {
    if (!displayValue) return;

    try {
      await navigator.clipboard.writeText(displayValue);

      appToast.success(`${label} copied.`);
    } catch {
      appToast.error("Failed to copy.");
    }
  }

  return (
    <div className={cn("space-y-2", className)}>
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-muted-foreground"
      >
        {label}
      </label>

      {editable ? (
        fieldType === "select" ? (
          <select
            id={inputId}
            disabled={disabled}
            value={displayValue}
            onChange={(e) => onChange?.(e.target.value)}
            className="flex h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="">
              {placeholder || `Select ${label}`}
            </option>

            {options.map((option) => (
              <option
                key={option}
                value={option}
              >
                {option}
              </option>
            ))}
          </select>
        ) : multiline || fieldType === "textarea" ? (
          <Textarea
            id={inputId}
            rows={rows}
            disabled={disabled}
            placeholder={placeholder}
            value={displayValue}
            onChange={(e) =>
              onChange?.(e.target.value)
            }
          />
        ) : (
          <Input
            id={inputId}
            type={type}
            disabled={disabled}
            placeholder={placeholder}
            value={displayValue}
            onChange={(e) =>
              onChange?.(e.target.value)
            }
          />
        )
      ) : (
        <div
          className={cn(
            "flex min-h-11 items-start justify-between gap-3 rounded-lg border bg-background px-4 py-3 transition-colors hover:bg-muted/30",
            (multiline || fieldType === "textarea") &&
              "min-h-28"
          )}
        >
          <span
            className={cn(
              "flex-1 whitespace-pre-wrap break-words text-sm",
              !displayValue &&
                "italic text-muted-foreground"
            )}
          >
            {displayValue || "Not added"}
          </span>

          {(copyable || external) && displayValue && (
            <div className="flex shrink-0 items-center gap-1">
              {copyable && (
                <IconButton
                  type="button"
                  onClick={handleCopy}
                  aria-label={`Copy ${label}`}
                >
                  <Copy className="size-4" />
                </IconButton>
              )}

              {external && (
                <IconButton
                  nativeButton={false}
                  render={
                    <a
                      href={displayValue}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  aria-label={`Open ${label}`}
                >
                  <ExternalLink className="size-4" />
                </IconButton>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}