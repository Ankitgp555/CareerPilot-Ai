"use client";

import ProfileField from "@/components/profile/profile-field";
import ProfileSection from "@/components/profile/profile-section";

import type { Profile } from "@/components/profile/profile-types";

type ProfileLinks = Pick<
  Profile,
  | "linkedin"
  | "github"
  | "portfolio"
  | "leetcode"
  | "hackerrank"
  | "otherLink"
>;

interface ProfileLinksProps {
  editable: boolean;
  links: ProfileLinks;
  onChange: (
    field: keyof ProfileLinks,
    value: string
  ) => void;
}

export default function ProfileLinks({
  editable,
  links,
  onChange,
}: ProfileLinksProps) {
  return (
    <ProfileSection
      title="Professional Links"
      description="Add your professional profiles so recruiters and employers can learn more about your work."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <ProfileField
          label="LinkedIn"
          value={links.linkedin}
          editable={editable}
          type="url"
          placeholder="https://linkedin.com/in/username"
          copyable
          external
          onChange={(value) =>
            onChange("linkedin", value)
          }
        />

        <ProfileField
          label="GitHub"
          value={links.github}
          editable={editable}
          type="url"
          placeholder="https://github.com/username"
          copyable
          external
          onChange={(value) =>
            onChange("github", value)
          }
        />

        <ProfileField
          label="Portfolio"
          value={links.portfolio}
          editable={editable}
          type="url"
          placeholder="https://yourportfolio.com"
          copyable
          external
          onChange={(value) =>
            onChange("portfolio", value)
          }
        />

        <ProfileField
          label="LeetCode"
          value={links.leetcode}
          editable={editable}
          type="url"
          placeholder="https://leetcode.com/u/username"
          copyable
          external
          onChange={(value) =>
            onChange("leetcode", value)
          }
        />

        <ProfileField
          label="HackerRank"
          value={links.hackerrank}
          editable={editable}
          type="url"
          placeholder="https://www.hackerrank.com/profile/username"
          copyable
          external
          onChange={(value) =>
            onChange("hackerrank", value)
          }
        />

        <ProfileField
          label="Other Link"
          value={links.otherLink}
          editable={editable}
          type="url"
          placeholder="https://your-link.com"
          copyable
          external
          onChange={(value) =>
            onChange("otherLink", value)
          }
        />
      </div>
    </ProfileSection>
  );
}