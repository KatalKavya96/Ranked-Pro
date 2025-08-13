"use client";

import { useState, useEffect } from "react";

const DIFF = ["easy", "medium", "hard"];
const SHIFTS = ["Shift 1", "Shift 2"];

export type Filters = {
  q: string;                 // search text
  difficulty: string | "";   // easy/medium/hard
  year: string | "";         // e.g., "2023"
  shift: string | "";        // "Shift 1"
  bookmarkedOnly: boolean;
};

export default function FilterPanel({
  onChange,
  initial,
}: {
  onChange: (f: Filters) => void;
  initial?: Partial<Filters>;
}) {
  const [f, setF] = useState<Filters>({
    q: "",
    difficulty: "",
    year: "",
    shift: "",
    bookmarkedOnly: false,
    ...initial,
  });

  useEffect(() => { onChange(f); }, [f, onChange]);

  return (
    <div className="card grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      <input
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
        placeholder="Search question text"
        value={f.q}
        onChange={(e) => setF({ ...f, q: e.target.value })}
      />

      <select
        className="rounded-md border border-gray-300 px-3 py-2 text-sm"
        value={f.difficulty}
        onChange={(e) => setF({ ...f, difficulty: e.target.value })}
      >
        <option value="">Difficulty</option>
        {DIFF.map((d) => <option key={d} value={d}>{d}</option>)}
      </select>

      <input
        className="rounded-md border border-gray-300 px-3 py-2 text-sm"
        placeholder="Year (e.g., 2023)"
        value={f.year}
        onChange={(e) => setF({ ...f, year: e.target.value })}
      />

      <select
        className="rounded-md border border-gray-300 px-3 py-2 text-sm"
        value={f.shift}
        onChange={(e) => setF({ ...f,
