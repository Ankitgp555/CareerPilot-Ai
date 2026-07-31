import { Schema, model, models } from "mongoose";

const savedJobSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    jobId: {
      type: Schema.Types.ObjectId,
      ref: "JobPosting",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

savedJobSchema.index(
  {
    userId: 1,
    jobId: 1,
  },
  {
    unique: true,
  }
);

const SavedJob =
  models.SavedJob || model("SavedJob", savedJobSchema);

export default SavedJob;