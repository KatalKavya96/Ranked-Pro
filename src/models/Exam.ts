import { Schema, model, models } from "mongoose";

const ExamSchema = new Schema(
  { slug: { type: String, unique: true, index: true }, name: { type: String, required: true } },
  { timestamps: true }
);

export default models.Exam || model("Exam", ExamSchema);
