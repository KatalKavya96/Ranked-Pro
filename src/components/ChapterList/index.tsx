import Link from "next/link";

export default function ChapterList({
  exam, subject, chapters,
}: {
  exam: string;
  subject: string;
  chapters: { slug: string; name: string; questionCount?: number }[];
}) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {chapters.map((c) => (
        <li key={c.slug} className="card">
          <div className="flex items-center justify-between">
            <Link href={`/${exam}/${subject}/${c.slug}`} className="font-medium hover:underline">
              {c.name}
            </Link>
            {typeof c.questionCount === "number" && (
              <span className="text-xs text-gray-500">{c.questionCount} Qs</span>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
