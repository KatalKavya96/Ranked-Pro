// src/app/(public)/page.tsx
import Link from "next/link";

// ---- Mock data (replace later with DB) ----
const SUBJECT_META: Record<
  string,
  { title: string; chapters: number; questions: number; solved: number; color: "green" | "amber" | "blue" }[]
> = {
  jee: [
    { title: "Physics",    chapters: 32, questions: 5292, solved: 1, color: "green" },
    { title: "Chemistry",  chapters: 33, questions: 5280, solved: 0, color: "amber" },
    { title: "Mathematics",chapters: 36, questions: 5253, solved: 0, color: "blue"  },
  ],
  neet: [
    { title: "Physics",    chapters: 29, questions: 4100, solved: 0, color: "green" },
    { title: "Chemistry",  chapters: 30, questions: 4200, solved: 0, color: "amber" },
    { title: "Biology",    chapters: 38, questions: 6800, solved: 0, color: "blue"  },
  ],
};

const EXAMS = [
  { slug: "jee",   name: "JEE Main",     subtitle: "Previous Year Questions with Solutions" },
  { slug: "jeeadv",name: "JEE Advanced", subtitle: "Previous Year Questions with Solutions" },
  { slug: "bitsat",name: "BITSAT",       subtitle: "Previous Year Questions with Solutions" },
  { slug: "viteee",name: "VITEEE",       subtitle: "Previous Year Questions with Solutions" },
  { slug: "neet",  name: "NEET",         subtitle: "Previous Year Questions with Solutions" },
  { slug: "aiims", name: "AIIMS",        subtitle: "Previous Year Questions with Solutions" },
  { slug: "nda",   name: "NDA",          subtitle: "Previous Year Questions with Solutions" },
  { slug: "cbse12",name: "Class 12 CBSE",subtitle: "Previous Year Questions with Solutions" },
  { slug: "nsat",  name: "NSAT",         subtitle: "Previous Year Questions with Solutions" },
];

// Small helper
function pct(solved: number, total: number) {
  if (!total) return 0;
  return Math.round((solved / total) * 100);
}

// Color helpers for subject cards
function subjectBorder(color: "green" | "amber" | "blue") {
  return {
    green: "shadow-[0_6px_0_0_#22c55e] border-b-4 border-b-green-500",
    amber: "shadow-[0_6px_0_0_#f59e0b] border-b-4 border-b-amber-500",
    blue:  "shadow-[0_6px_0_0_#3b82f6] border-b-4 border-b-blue-500",
  }[color];
}
function progressBar(color: "green" | "amber" | "blue") {
  return {
    green: "bg-green-500",
    amber: "bg-amber-500",
    blue:  "bg-blue-500",
  }[color];
}

export default function HomePage({
  searchParams,
}: {
  searchParams?: { exam?: string };
}) {
  // chosen exam via ?exam=jee (or neet)
  const chosen = (searchParams?.exam || "").toLowerCase();
  const subjects = SUBJECT_META[chosen] || [];

  return (
    <section className="container py-8">
      {/* Header bar (Play / Problems / Profile could live in Navbar; keeping page focused) */}

      {/* SUBJECTS + PROGRESS (only if exam chosen) */}
      {subjects.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {subjects.map((s) => {
            const percent = pct(s.solved, s.questions);
            return (
              <div
                key={s.title}
                className={`rounded-xl border border-gray-200 bg-white p-5 shadow ${subjectBorder(s.color)}`}
              >
                <div className="text-2xl font-semibold">{s.title}</div>
                <div className="mt-1 text-sm text-gray-600">
                  {s.chapters} Chapters, {s.questions} Questions
                </div>

                <div className="mt-4 text-sm text-gray-600">
                  {s.solved}/{s.questions} solved
                  <span className="float-right">{percent}%</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-200">
                  <div
                    className={`h-full ${progressBar(s.color)}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
          {/* Right-side blank panel from screenshot */}
          <div className="hidden md:block md:col-span-1 md:col-start-4">
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow">
              {/* keep empty for now (announcements / streaks / ads later) */}
              <div className="h-[260px] rounded-lg bg-gray-50" />
            </div>
          </div>
        </div>
      )}

      {/* EXAMS SECTION */}
      <div className={`${subjects.length > 0 ? "mt-10" : ""}`}>
        <h2 className="mb-4 text-center text-lg font-semibold">Examinations</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {EXAMS.map((ex) => (
            <Link
              key={ex.slug}
              href={`/?exam=${ex.slug === "jeeadv" ? "jee" : ex.slug}`} // simple: map jeeadv to jee for demo
              className="group flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow transition hover:shadow-md"
            >
              {/* Logo placeholder */}
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-sm text-gray-600">
                {/* Drop real logos later */}
                {ex.name.slice(0, 2)}
              </div>

              <div className="flex-1">
                <div className="font-medium group-hover:underline">{ex.name}</div>
                <div className="text-sm text-gray-500">{ex.subtitle}</div>
              </div>

              <span className="translate-x-0 text-gray-400 transition group-hover:translate-x-1">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
