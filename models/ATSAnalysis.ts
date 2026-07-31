import mongoose, { Schema, models, model } from "mongoose";

const ATSAnalysisSchema = new Schema(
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
    },

    resumeId: {
      type: Schema.Types.ObjectId,
      ref: "Resume",
      required: true,
    },

    jobId: {
      type: Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },

    atsScore: {
      type: Number,
      required: true,
    },

    matchedKeywords: [String],

    missingKeywords: [String],

    strengths: [String],

    weaknesses: [String],

    suggestions: [String],

    aiModel: {
      type: String,
      default: "gemini",
    },
  },
  {
    timestamps: true,
  }
);

export default models.ATSAnalysis ||
  model("ATSAnalysis", ATSAnalysisSchema);