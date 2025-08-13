import { connectDB } from "@/lib/db";
import Exam from "@/models/Exam";

export async function listExams() {
  await connectDB();
  return Exam.find().sort({ name: 1 }).lean();
}

export async function getExam(slug: string) {
  await connectDB();
  return Exam.findOne({ slug }).lean();
}
