import { Schema, model, models } from "mongoose";

const QuestionSchema = new Schema(
  {
    examSlug:    { type: String, required: true },
    subjectSlug: { type: String, required: true },
    chapterSlug: { type: String, required: true },
    year: Number,
    shift: String,                  // "Shift 1" | "Shift 2"
    difficulty: String,             // "easy" | "medium" | "hard"
    text: { type: String, required: true },
    options: {
      A: String, B: String, C: String, D: String,
    },
    answerKey: String,              // "A" | "B" | "C" | "D"
    tags: [String],
  },
  { timestamps: true }
);

QuestionSchema.index({ examSlug:1, subjectSlug:1, chapterSlug:1, difficulty:1, year:1 });

export default models.Question || model("Question", QuestionSchema);
