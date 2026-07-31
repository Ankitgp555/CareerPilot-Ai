"use client";

import { useEffect, useState } from "react";

import ProfileField from "@/components/profile/profile-field";
import ProfileHeader from "@/components/profile/profile-header";
import ProfileLinks from "@/components/profile/profile-links";
import ProfileSection from "@/components/profile/profile-section";
import SkillsSection from "@/components/profile/skills-section";

import {
  type Profile,
  initialProfile,
} from "@/components/profile/profile-types";

import { appToast } from "@/lib/toast";
import CountrySelect from "@/components/profile/country-select";

export default function ProfileForm() {
  const [profile, setProfile] =
    useState<Profile>(initialProfile);

  const [originalProfile, setOriginalProfile] =
    useState<Profile>(initialProfile);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [isEditing, setIsEditing] =
    useState(false);

  const GENDER_OPTIONS = [
    "Male",
    "Female",
    "Non-binary",
    "Prefer not to say",
  ];

  const EMPLOYMENT_TYPE_OPTIONS = [
    "Full-time",
    "Part-time",
    "Internship",
    "Contract",
    "Freelance",
    "Temporary",
    "Self-employed",
  ];

  const NOTICE_PERIOD_OPTIONS = [
    "Immediate",
    "15 Days",
    "30 Days",
    "45 Days",
    "60 Days",
    "90 Days",
  ];

  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {
    try {
      setLoading(true);

      const response = await fetch("/api/profile");

      if (!response.ok) {
        throw new Error("Failed to load profile.");
      }

      const data = await response.json();

      const profileData: Profile = {
        ...initialProfile,
        ...(data.profile ?? {}),
      };

      setProfile(profileData);
      setOriginalProfile(profileData);
    } catch (error) {
      console.error(error);

      appToast.error("Unable to load profile.");

      setProfile(initialProfile);
      setOriginalProfile(initialProfile);
    } finally {
      setLoading(false);
    }
  }

  function updateField<K extends keyof Profile>(
    field: K,
    value: Profile[K]
  ) {
    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  async function saveProfile() {
    try {
      setSaving(true);

      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(profile),
      });

      if (!response.ok) {
        const data = await response.json();

        throw new Error(
          data.message ?? "Failed to save profile."
        );
      }

      const data = await response.json();

      setProfile(data.profile);
      setOriginalProfile(data.profile);

      setIsEditing(false);

      appToast.success(
        "Profile updated successfully."
      );
    } catch (error) {
      console.error(error);

      appToast.error(
        error instanceof Error
          ? error.message
          : "Failed to update profile."
      );
    } finally {
      setSaving(false);
    }
  }

  function cancelEditing() {
    setProfile(originalProfile);
    setIsEditing(false);
  }

  if (loading) {
    return (
      <div className="flex h-80 items-center justify-center">
        <p className="text-muted-foreground">
          Loading profile...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ProfileHeader
        isEditing={isEditing}
        saving={saving}
        onEdit={() => setIsEditing(true)}
        onCancel={cancelEditing}
        onSave={saveProfile}
      />

      <ProfileSection
        title="Personal Information"
        description="Basic information used across your account."
      >
        <ProfileField
          label="Full Name"
          value={profile.fullName}
          editable={isEditing}
          placeholder="John Doe"
          onChange={(value) =>
            updateField("fullName", value)
          }
        />

        <ProfileField
          label="Email Address"
          value={profile.email}
          type="email"
          disabled
        />

        <ProfileField
          label="Phone Number"
          value={profile.phone}
          editable={isEditing}
          type="tel"
          placeholder="+91 9876543210"
          copyable
          onChange={(value) =>
            updateField("phone", value)
          }
        />

        <ProfileField
          label="Date of Birth"
          value={profile.dateOfBirth}
          editable={isEditing}
          type="date"
          onChange={(value) =>
            updateField("dateOfBirth", value)
          }
        />

        <ProfileField
          label="Gender"
          value={profile.gender}
          editable={isEditing}
          fieldType="select"
          options={GENDER_OPTIONS}
          placeholder="Select Gender"
          onChange={(value) =>
            updateField("gender", value)
          }
        />

        <ProfileField
          label="Address"
          value={profile.address}
          editable={isEditing}
          multiline
          placeholder="Street address"
          copyable
          onChange={(value) =>
            updateField("address", value)
          }
        />

        <ProfileField
          label="City"
          value={profile.city}
          editable={isEditing}
          placeholder="Kanpur"
          onChange={(value) =>
            updateField("city", value)
          }
        />

        <CountrySelect
          value={profile.country}
          editable={isEditing}
          onChange={(value) =>
            updateField("country", value)
          }
        />
      </ProfileSection>

      <ProfileSection
        title="Professional Information"
        description="Information recruiters and hiring managers care about."
      >
        <ProfileField
          label="Current Role"
          value={profile.currentRole}
          editable={isEditing}
          placeholder="Frontend Developer"
          onChange={(value) =>
            updateField("currentRole", value)
          }
        />

        <ProfileField
          label="Desired Role"
          value={profile.desiredRole}
          editable={isEditing}
          placeholder="Full Stack Developer"
          onChange={(value) =>
            updateField("desiredRole", value)
          }
        />

        <ProfileField
          label="Current Company"
          value={profile.currentCompany}
          editable={isEditing}
          placeholder="Google"
          onChange={(value) =>
            updateField("currentCompany", value)
          }
        />
                <ProfileField
          label="Years of Experience"
          value={profile.yearsOfExperience}
          editable={isEditing}
          type="number"
          placeholder="2"
          onChange={(value) =>
            updateField(
              "yearsOfExperience",
              Number(value) || 0
            )
          }
        />

        <ProfileField
          label="Employment Type"
          value={profile.employmentType}
          editable={isEditing}
          fieldType="select"
          options={EMPLOYMENT_TYPE_OPTIONS}
          placeholder="Select Employment Type"
          onChange={(value) =>
            updateField("employmentType", value)
          }
        />
        <ProfileField
          label="Highest Qualification"
          value={profile.highestQualification}
          editable={isEditing}
          placeholder="Master's Degree"
          onChange={(value) =>
            updateField(
              "highestQualification",
              value
            )
          }
        />

        <ProfileField
          label="Preferred Location"
          value={profile.preferredLocation}
          editable={isEditing}
          placeholder="Noida, Bengaluru, Remote"
          onChange={(value) =>
            updateField(
              "preferredLocation",
              value
            )
          }
        />

        <ProfileField
          label="Notice Period"
          value={profile.noticePeriod}
          editable={isEditing}
          fieldType="select"
          options={NOTICE_PERIOD_OPTIONS}
          placeholder="Select Notice Period"
          onChange={(value) =>
            updateField("noticePeriod", value)
          }
        />
      </ProfileSection>

      <ProfileLinks
        editable={isEditing}
        links={{
          linkedin: profile.linkedin,
          github: profile.github,
          portfolio: profile.portfolio,
          leetcode: profile.leetcode,
          hackerrank: profile.hackerrank,
          otherLink: profile.otherLink,
        }}
        onChange={updateField}
      />

      <SkillsSection
        editable={isEditing}
        skills={profile.skills}
        onChange={(skills) =>
          updateField("skills", skills)
        }
      />
    </div>
  );
}