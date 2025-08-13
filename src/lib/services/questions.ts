import { connectDB } from "@/lib/db";
import Question from "@/models/Question";

export type QuestionFilters = {
  difficulty?: string;
  year?: number;
  shift?: string;
  q?: string;
  bookmarkedOnly?: boolean; // coming later
  page?: number;
  limit?: number;
};

export async function listQuestions(
  examSlug: string,
  subjectSlug: string,
  chapterSlug: string,
  filters: QuestionFilters = {}
) {
  await connectDB();

  const { difficulty, year, shift, q, page = 1, limit = 50 } = filters;

  const query: any = { examSlug, subjectSlug, chapterSlug };
  if (difficulty) query.difficulty = difficulty;
  if (year) query.year = year;
  if (shift) query.shift = shift;
  if (q) query.text = { $regex: q, $options: "i" };

  const [items, total] = await Promise.all([
    Question.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Question.countDocuments(query),
  ]);

  return { items, total, page, limit };
}
