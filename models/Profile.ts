import { Schema, model, models } from "mongoose";

const profileSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },

    // =========================
    // Personal Information
    // =========================

    fullName: {
      type: String,
      trim: true,
      default: "",
    },

    phone: {
      type: String,
      trim: true,
      default: "",
    },

    dateOfBirth: {
      type: String,
      default: "",
    },

    gender: {
      type: String,
      enum: [
        "",
        "Male",
        "Female",
        "Non-binary",
        "Prefer not to say",
      ],
      default: "",
    },

    address: {
      type: String,
      trim: true,
      default: "",
    },

    city: {
      type: String,
      trim: true,
      default: "",
    },

    country: {
      type: String,
      trim: true,
      default: "",
    },

    // =========================
    // Professional Information
    // =========================

    currentRole: {
      type: String,
      trim: true,
      default: "",
    },

    desiredRole: {
      type: String,
      trim: true,
      default: "",
    },

    currentCompany: {
      type: String,
      trim: true,
      default: "",
    },

    yearsOfExperience: {
      type: Number,
      default: 0,
      min: 0,
      max: 60,
    },

    employmentType: {
      type: String,
      enum: [
        "",
        "Full-time",
        "Part-time",
        "Internship",
        "Contract",
        "Freelance",
        "Temporary",
        "Self-employed",
      ],
      default: "",
    },

    highestQualification: {
      type: String,
      trim: true,
      default: "",
    },

    preferredLocation: {
      type: String,
      trim: true,
      default: "",
    },

    noticePeriod: {
      type: String,
      enum: [
        "",
        "Immediate",
        "15 Days",
        "30 Days",
        "45 Days",
        "60 Days",
        "90 Days",
      ],
      default: "",
    },

    // =========================
    // Professional Links
    // =========================

    linkedin: {
      type: String,
      trim: true,
      default: "",
    },

    github: {
      type: String,
      trim: true,
      default: "",
    },

    portfolio: {
      type: String,
      trim: true,
      default: "",
    },

    leetcode: {
      type: String,
      trim: true,
      default: "",
    },

    hackerrank: {
      type: String,
      trim: true,
      default: "",
    },

    otherLink: {
      type: String,
      trim: true,
      default: "",
    },

    // =========================
    // Skills
    // =========================

    skills: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const Profile =
  models.Profile || model("Profile", profileSchema);

export default Profile;