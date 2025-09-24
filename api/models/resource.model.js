import mongoose from "mongoose";

const ResourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    major: {
      type: String,
      required: true,
    },
    course: {
      type: String,
      required: true,
    },
    semester: {
      type: String,
      required: true,
    },
    resourceType: {
      type: String,
      enum: ["Lecture", "Book", "Solution", "Exam"],
      required: true,
    },
    description: {
      type: String,
      default: "",
    },

    filePath: { type: String },
    fileSize: { type: Number },
    fileMIME: { type: String },
    fileHash: { type: String },
    linkUrl: { type: String },

    uploader: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
      index: true,
    },
    rejectionReason: { type: String }, // if file is rejected
    titleNorm: {
      type: String,
      index: true,
    },
  },
  { timestamps: true }
);

ResourceSchema.index({
  major: 1,
  course: 1,
  semester: 1,
  resourceType: 1,
  titleNorm: 1,
});

const Resource = mongoose.model("Resource", ResourceSchema);

export default Resource;
