// src/app/(public)/page.tsx
import Link from "next/link";
import { listExams, getExam } from "@/lib/services/exams";
import { listSubjects, countQuestionsForSubject } from "@/lib/services/subjects";

function pretty(s: string) {
  return s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}
function barColor(i: number) {
  return ["bg-green-500","bg-amber-500","bg-blue-500"][i % 3];
}
function cardShadow(i: number) {
  return [
    "shadow-[0_6px_0_0_#22c55e] border-b-4 border-b-green-500",
    "shadow-[0_6px_0_0_#f59e0b] border-b-4 border-b-amber-500",
    "shadow-[0_6px_0_0_#3b82f6] border-b-4 border-b-blue-500",
  ][i % 3];
}

export default async function HomePage({ searchParams }: { searchParams?: { exam?: string } }) {
  const chosenExamSlug = (searchParams?.exam || "").toLowerCase();

  // Always show all exams
  const exams = await listExams();

  // If a specific exam is chosen, load its subjects + question counts
  let subjectCards: { title: string; chapters: number; questions: number; solved: number }[] = [];
  if (chosenExamSlug) {
    const exam = await getExam(chosenExamSlug);
    if (exam) {
      const subjects = await listSubjects(chosenExamSlug);
      subjectCards = await Promise.all(
        subjects.map(async (s) => {
          const questions = await countQuestionsForSubject(chosenExamSlug, s.slug);
          // solved = 0 for now; later read from Progress
          const chapters = 0; // optional: query chapters count if you want exact
          return { title: s.name, chapters, questions, solved: 0 };
        })
      );
    }
  }

  return (
    <section className="container py-8">
      {/* SUBJECTS + PROGRESS (only when a valid exam is chosen) */}
      {subjectCards.length > 0 && (
        <div className="grid gap-6 md:grid-cols-3">
          {subjectCards.map((s, i) => {
            const percent = s.questions ? Math.round((s.solved / s.questions) * 100) : 0;
            return (
              <div
                key={s.title}
                className={`rounded-xl border border-gray-200 bg-white p-5 shadow ${cardShadow(i)}`}
              >
                <div className="text-2xl font-semibold">{s.title}</div>
                <div className="mt-1 text-sm text-gray-600">
                  {s.chapters || "—"} Chapters, {s.questions} Questions
                </div>

                <div className="mt-4 text-sm text-gray-600">
                  {s.solved}/{s.questions} solved
                  <span className="float-right">{percent}%</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-200">
                  <div className={`h-full ${barColor(i)}`} style={{ width: `${percent}%` }} />
                </div>
              </div>
            );
          })}

          {/* right blank panel (optional placeholder) */}
          <div className="hidden md:block md:col-span-1 md:col-start-4">
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow">
              <div className="h-[260px] rounded-lg bg-gray-50" />
            </div>
          </div>
        </div>
      )}

      {/* EXAM GRID */}
      <div className={`${subjectCards.length > 0 ? "mt-10" : ""}`}>
        <h2 className="mb-4 text-center text-lg font-semibold">Examinations</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {exams.map((ex: any) => (
            <Link
              key={ex.slug}
              href={`/?exam=${ex.slug}`}
              className="group flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow transition hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-sm text-gray-600">
                {ex.name.slice(0, 2)}
              </div>
              <div className="flex-1">
                <div className="font-medium group-hover:underline">{ex.name}</div>
                <div className="text-sm text-gray-500">Previous Year Questions with Solutions</div>
              </div>
              <span className="translate-x-0 text-gray-400 transition group-hover:translate-x-1">→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
