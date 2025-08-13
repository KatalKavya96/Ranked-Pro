import { Schema, model, models } from "mongoose";

const SubjectSchema = new Schema(
  {
    examSlug: { type: String, index: true, required: true },
    slug:     { type: String, required: true },
    name:     { type: String, required: true },
    order:    { type: Number, default: 0 },
  },
  { timestamps: true }
);

SubjectSchema.index({ examSlug: 1, slug: 1 }, { unique: true });

export default models.Subject || model("Subject", SubjectSchema);
