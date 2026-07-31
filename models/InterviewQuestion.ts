import mongoose, { Schema, model, models } from "mongoose";

const QuestionSchema = new Schema(
  {
    question: {
      type: String,
      required: true,
    },

    answer: {
      type: String,
      required: true,
    },

    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Medium",
    },
  },
  {
    _id: false,
  }
);

const InterviewQuestionSchema = new Schema(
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

    technicalQuestions: {
      type: [QuestionSchema],
      default: [],
    },

    behavioralQuestions: {
      type: [QuestionSchema],
      default: [],
    },

    hrQuestions: {
      type: [QuestionSchema],
      default: [],
    },

    interviewTips: {
      type: [String],
      default: [],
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


InterviewQuestionSchema.index({
  userId: 1,
});

export default
  models.InterviewQuestion ||
  model("InterviewQuestion", InterviewQuestionSchema);