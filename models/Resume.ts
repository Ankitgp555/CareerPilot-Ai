import mongoose, { Schema, models } from "mongoose";

const ResumeSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Unique filename
    fileName: {
      type: String,
      required: true,
    },

    // Original filename
    originalFileName: {
      type: String,
      required: true,
    },

    // Cloudinary secure URL
    fileUrl: {
      type: String,
      required: true,
    },

    // ⭐ NEW
    publicId: {
      type: String,
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    analysis: {
      type: Schema.Types.ObjectId,
      ref: "ResumeAnalysis",
      default: null,
    },

    uploadedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const Resume =
  models.Resume ||
  mongoose.model("Resume", ResumeSchema);

export default Resume;