"use client";

import { useId } from "react";
import countries from "world-countries";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const COUNTRY_OPTIONS = countries
  .map((country) => country.name.common)
  .sort((a, b) => a.localeCompare(b));

interface CountrySelectProps {
  label?: string;
  value: string;
  editable?: boolean;
  disabled?: boolean;
  className?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
}

export default function CountrySelect({
  label = "Country",
  value,
  editable = false,
  disabled = false,
  className,
  placeholder = "Search country...",
  onChange,
}: CountrySelectProps) {
  const inputId = useId();
  const listId = `${inputId}-countries`;

  if (!editable) {
    return (
      <div className={cn("space-y-2", className)}>
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-muted-foreground"
        >
          {label}
        </label>

        <div className="flex min-h-11 items-center rounded-lg border bg-background px-4 py-3">
          <span
            className={cn(
              "text-sm",
              !value && "italic text-muted-foreground"
            )}
          >
            {value || "Not added"}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("space-y-2", className)}>
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-muted-foreground"
      >
        {label}
      </label>

      <Input
        id={inputId}
        list={listId}
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        autoComplete="off"
        onChange={(e) => onChange?.(e.target.value)}
      />

      <datalist id={listId}>
        {COUNTRY_OPTIONS.map((country) => (
          <option
            key={country}
            value={country}
          />
        ))}
      </datalist>
    </div>
  );
}