import mongoose, { model, models } from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    fileId: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Project = models.Project || model("Project", projectSchema);
export default Project;
