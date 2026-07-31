import mongoose, { Schema, models } from "mongoose";

const ResumeAnalysisSchema = new Schema(
  {
    resume: {
      type: Schema.Types.ObjectId,
      ref: "Resume",
      required: true,
    },

    extractedText: {
      type: String,
      required: true,
    },

    atsScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    strengths: {
      type: [String],
      default: [],
    },

    weaknesses: {
      type: [String],
      default: [],
    },

    missingSkills: {
      type: [String],
      default: [],
    },

    grammar: {
      type: String,
      default: "",
    },

    professionalism: {
      type: String,
      default: "",
    },

    suggestions: {
      type: [String],
      default: [],
    },

    analysisVersion: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
  }
);

ResumeAnalysisSchema.index({ resume: 1 });
ResumeAnalysisSchema.index({ user: 1 });

export default models.ResumeAnalysis ||
  mongoose.model("ResumeAnalysis", ResumeAnalysisSchema);