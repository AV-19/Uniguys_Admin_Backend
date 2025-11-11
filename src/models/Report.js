import mongoose from "mongoose";

const { Schema } = mongoose;

const ReportSchema = new Schema(
  {
    reporter: { type: Schema.Types.ObjectId, ref: "users", required: true, index: true },      // who reported
    reportedUser: { type: Schema.Types.ObjectId, ref: "users", required: true, index: true },  // who is being reported

    reason: {
      type: String,
      enum: ["spam", "harassment", "inappropriate", "fake", "other"],
      default: "other",
      index: true,
    },
    description: { type: String, default: "" },

    // workflow
    status: {
      type: String,
      enum: ["pending", "reviewing", "resolved", "dismissed"],
      default: "pending",
      index: true,
    },
    isCompleted: { type: Boolean, default: false },

    severity: { type: String, enum: ["low", "medium", "high"], default: "medium", index: true },

    // optional evidence (urls, file paths, etc.)
    evidence: { type: [String], default: [] },

    // resolution metadata
    reviewedBy: { type: String, default: "" }, // admin id/email
    adminNotes: { type: String, default: "" },
    action: { type: String, enum: ["none", "warning", "blocked", "banned"], default: "none" },

    // timestamps
    createdAt: { type: Date, default: Date.now, index: true },
    updatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// helpful compound index for listing
ReportSchema.index({ status: 1, createdAt: -1 });

export const Report = mongoose.model("reports", ReportSchema);
