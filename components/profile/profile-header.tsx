"use client";

import { Pencil, Save, X } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ProfileHeaderProps {
  isEditing: boolean;
  saving?: boolean;

  title?: string;
  description?: string;

  onEdit: () => void;
  onCancel: () => void;
  onSave: () => void;
}

export default function ProfileHeader({
  isEditing,
  saving = false,
  title = "Profile",
  description = "Manage your personal and professional information.",
  onEdit,
  onCancel,
  onSave,
}: ProfileHeaderProps) {
  return (
    <header className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">
          {title}
        </h1>

        <p className="max-w-2xl text-sm text-muted-foreground">
          {description}
        </p>
      </div>

      {!isEditing ? (
        <Button
          type="button"
          variant="outline"
          onClick={onEdit}
          className="self-start"
        >
          <Pencil className="size-4" />
          <span>Edit Profile</span>
        </Button>
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={saving}
            onClick={onCancel}
          >
            <X className="size-4" />
            <span>Cancel</span>
          </Button>

          <Button
            type="button"
            disabled={saving}
            onClick={onSave}
          >
            <Save className="size-4" />

            <span>
              {saving
                ? "Saving..."
                : "Save Changes"}
            </span>
          </Button>
        </div>
      )}
    </header>
  );
}