import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface ProfileSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  headerAction?: ReactNode;
}

export default function ProfileSection({
  title,
  description,
  children,
  className,
  headerAction,
}: ProfileSectionProps) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-xl border bg-background shadow-sm",
        className
      )}
    >
      <header className="flex flex-col gap-4 border-b px-6 py-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold tracking-tight">
            {title}
          </h2>

          {description && (
            <p className="text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        {headerAction && (
          <div className="shrink-0">
            {headerAction}
          </div>
        )}
      </header>

      <div className="grid gap-6 p-6 md:grid-cols-2">
        {children}
      </div>
    </section>
  );
}