import mongoose, { Schema, model, models } from "mongoose";

const CoverLetterSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    applicationId: {
      type: Schema.Types.ObjectId,
      ref: "Application",
      required: true,
      unique: true,
    },

    resumeId: {
      type: Schema.Types.ObjectId,
      ref: "Resume",
      required: true,
    },

    jobId: {
      type: Schema.Types.ObjectId,
      ref: "JobPosting",
      required: true,
    },

    content: {
      type: String,
      required: true,
    },

    aiModel: {
      type: String,
      default: "gemini",
    },
  },
  {
    timestamps: true,
  }
);

CoverLetterSchema.index({
  userId: 1,
});

export default
  models.CoverLetter ||
  model("CoverLetter", CoverLetterSchema);