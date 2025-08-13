import { connectDB } from "@/lib/db";
import Subject from "@/models/Subject";
import Chapter from "@/models/Chapter";
import Question from "@/models/Question";

export async function listSubjects(examSlug: string) {
  await connectDB();
  return Subject.find({ examSlug }).sort({ order: 1, name: 1 }).lean();
}

export async function listChapters(examSlug: string, subjectSlug: string) {
  await connectDB();
  return Chapter.find({ examSlug, subjectSlug }).sort({ name: 1 }).lean();
}

/** sums chapter questionCount or counts direct from questions if missing */
export async function countQuestionsForSubject(examSlug: string, subjectSlug: string) {
  await connectDB();

  // Prefer Chapter.questionCount if present:
  const chapters = await Chapter.find({ examSlug, subjectSlug }).select("questionCount").lean();
  const sum = chapters.reduce((n, c) => n + (c.questionCount || 0), 0);
  if (sum > 0) return sum;

  // Fallback: count Questions
  const total = await Question.countDocuments({ examSlug, subjectSlug });
  return total;
}
