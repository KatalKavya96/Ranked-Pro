/* Run with:  ts-node scripts/seed.ts  (or package.json script) */
import "dotenv/config";
import mongoose from "mongoose";
import Exam from "@/models/Exam";
import Subject from "@/models/Subject";
import Chapter from "@/models/Chapter";
import Question from "@/models/Question";

async function main() {
  const uri = process.env.MONGODB_URI!;
  await mongoose.connect(uri, { dbName: "ranked" });

  // Exams
  await Exam.deleteMany({});
  await Exam.insertMany([
    { slug: "jee",  name: "JEE"  },
    { slug: "neet", name: "NEET" },
  ]);

  // Subjects
  await Subject.deleteMany({});
  await Subject.insertMany([
    { examSlug: "jee",  slug: "physics",    name: "Physics",    order: 1 },
    { examSlug: "jee",  slug: "chemistry",  name: "Chemistry",  order: 2 },
    { examSlug: "jee",  slug: "maths",      name: "Mathematics",order: 3 },

    { examSlug: "neet", slug: "physics",    name: "Physics",    order: 1 },
    { examSlug: "neet", slug: "chemistry",  name: "Chemistry",  order: 2 },
    { examSlug: "neet", slug: "biology",    name: "Biology",    order: 3 },
  ]);

  // Chapters
  await Chapter.deleteMany({});
  await Chapter.insertMany([
    { examSlug: "jee", subjectSlug: "physics",   slug: "kinematics", name: "Kinematics", questionCount: 2 },
    { examSlug: "jee", subjectSlug: "physics",   slug: "gravitation", name: "Gravitation", questionCount: 0 },
    { examSlug: "jee", subjectSlug: "chemistry", slug: "atomic-structure", name: "Atomic Structure", questionCount: 0 },
    { examSlug: "jee", subjectSlug: "maths",     slug: "quadratic-equations", name: "Quadratic Equations", questionCount: 0 },

    { examSlug: "neet", subjectSlug: "biology",  slug: "cell", name: "Cell", questionCount: 0 },
  ]);

  // Questions (just a couple)
  await Question.deleteMany({});
  await Question.insertMany([
    {
      examSlug: "jee", subjectSlug: "physics", chapterSlug: "kinematics",
      text: "A body with constant acceleration has which graph as a straight line?",
      options: { A: "v–t", B: "x–t", C: "a–x", D: "x–v" }, answerKey: "A",
      difficulty: "easy", year: 2020, shift: "Shift 1",
    },
    {
      examSlug: "jee", subjectSlug: "physics", chapterSlug: "kinematics",
      text: "Slope of velocity–time graph is?",
      options: { A: "Displacement", B: "Acceleration", C: "Jerk", D: "Velocity" }, answerKey: "B",
      difficulty: "easy", year: 2021, shift: "Shift 2",
    },
  ]);

  console.log("Seeded ✅");
  await mongoose.disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
