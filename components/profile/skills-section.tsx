"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

import ProfileSection from "@/components/profile/profile-section";
import type { Profile } from "@/components/profile/profile-types";

import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { Input } from "@/components/ui/input";

interface SkillsSectionProps {
  skills: Profile["skills"];
  editable?: boolean;
  onChange?: (skills: Profile["skills"]) => void;
}

export default function SkillsSection({
  skills = [],
  editable = false,
  onChange,
}: SkillsSectionProps) {
  const [value, setValue] = useState("");

  const safeSkills = skills ?? [];

  function addSkill() {
    const skill = value.trim();

    if (!skill) return;

    const exists = safeSkills.some(
      (item) =>
        item.trim().toLowerCase() ===
        skill.toLowerCase()
    );

    if (exists) {
      setValue("");
      return;
    }

    onChange?.([...safeSkills, skill]);
    setValue("");
  }

  function removeSkill(skill: string) {
    onChange?.(
      safeSkills.filter((item) => item !== skill)
    );
  }

  return (
    <ProfileSection
      title="Skills"
      description="Add the technologies, frameworks, tools, and platforms you are comfortable working with."
    >
      <div className="space-y-5 md:col-span-2">
        {editable && (
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input
              value={value}
              placeholder="React, Next.js, MongoDB..."
              onChange={(e) =>
                setValue(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addSkill();
                }
              }}
            />

            <Button
              type="button"
              onClick={addSkill}
              disabled={!value.trim()}
            >
              <Plus className="size-4" />
              Add Skill
            </Button>
          </div>
        )}

        {safeSkills.length === 0 ? (
          <div className="rounded-lg border border-dashed px-6 py-10 text-center">
            <p className="text-sm text-muted-foreground">
              No skills added yet.
            </p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {safeSkills.map((skill) => (
              <div
                key={skill}
                className="inline-flex items-center gap-2 rounded-full border bg-muted px-3 py-1.5 text-sm"
              >
                <span>{skill}</span>

                {editable && (
                  <IconButton
                    type="button"
                    size="icon-sm"
                    variant="ghost"
                    onClick={() =>
                      removeSkill(skill)
                    }
                    aria-label={`Remove ${skill}`}
                  >
                    <X className="size-3.5" />
                  </IconButton>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </ProfileSection>
  );
}