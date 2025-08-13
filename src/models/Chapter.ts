import { Schema, model, models } from "mongoose";

const ChapterSchema = new Schema(
  {
    examSlug:    { type: String, required: true },
    subjectSlug: { type: String, required: true },
    slug:        { type: String, required: true },
    name:        { type: String, required: true },
    questionCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ChapterSchema.index({ examSlug: 1, subjectSlug: 1, slug: 1 }, { unique: true });

export default models.Chapter || model("Chapter", ChapterSchema);
