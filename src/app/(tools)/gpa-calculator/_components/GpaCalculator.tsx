"use client";

import { useState } from "react";

const SUBJECTS = [
  "Nepali",
  "English",
  "C. Math",
  "Science",
  "Social Studies",
  "EPH",
  "Opt I",
  "Opt II",
];

// min percent, grade, description, grade point, percent label
const SCALE = [
  [90, "A+", "Outstanding", 4.0, "90 to 100"],
  [80, "A", "Excellent", 3.6, "80 to below 90"],
  [70, "B+", "Very Good", 3.2, "70 to below 80"],
  [60, "B", "Good", 2.8, "60 to below 70"],
  [50, "C+", "Satisfactory", 2.4, "50 to below 60"],
  [40, "C", "Acceptable", 2.0, "40 to below 50"],
  [35, "D", "Basic", 1.6, "35 to below 40"],
  [0, "NG", "Not Graded", 0, "0 to below 35"],
] as const;

const gradeFor = (mark: number) => SCALE.find(([min]) => mark >= min)!;

const card = "bg-card overflow-x-auto rounded-lg border lg:rounded-2xl";
const head = "bg-slate-100 text-slate-900";
const cell = "px-4 py-3 text-center";

export default function GpaCalculator() {
  const [marks, setMarks] = useState<string[]>(() => SUBJECTS.map(() => ""));

  const setMark = (index: number, value: string) => {
    // Accept only 0 to 100, with up to two decimals.
    if (!/^\d{0,3}(\.\d{0,2})?$/.test(value) || Number(value) > 100) return;
    setMarks((current) => current.map((m, i) => (i === index ? value : m)));
  };

  const grades = marks.map((m) => (m === "" || m === "." ? null : gradeFor(Number(m))));
  const entered = grades.filter((g) => g !== null);
  const complete = entered.length === SUBJECTS.length;
  const hasNG = entered.some((g) => g[1] === "NG");
  const gpa = complete ? entered.reduce((sum, g) => sum + g[3], 0) / SUBJECTS.length : 0;

  // Every subject is out of 100, so the overall percentage is the average mark.
  const percentage = complete ? marks.reduce((sum, m) => sum + Number(m), 0) / SUBJECTS.length : 0;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className={card}>
        <table className="w-full min-w-120 text-sm md:text-base">
          <thead className={head}>
            <tr>
              {["Subject", "Obtained Mark", "Marks in %", "Grade", "Grade Point"].map((title) => (
                <th key={title} className={cell}>
                  {title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SUBJECTS.map((subject, i) => (
              <tr key={subject} className="border-t">
                <td className={cell}>{subject}</td>
                <td className={cell}>
                  <input
                    inputMode="decimal"
                    aria-label={`${subject} mark out of 100`}
                    placeholder="0 - 100"
                    value={marks[i]}
                    onChange={(event) => setMark(i, event.target.value)}
                    className="w-28 rounded-md border bg-transparent px-3 py-2 text-center"
                  />
                </td>
                <td className={cell}>{grades[i] ? `${Number(marks[i]).toFixed(2)}%` : "–"}</td>
                <td className={cell}>{grades[i]?.[1] ?? "–"}</td>
                <td className={cell}>{grades[i] ? grades[i][3].toFixed(1) : "–"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-card flex flex-wrap items-center justify-between gap-4 rounded-lg border p-5 lg:rounded-2xl">
        <div aria-live="polite">
          <p className="text-muted-foreground text-sm">Average GPA</p>
          <p className="text-3xl font-bold text-slate-900">
            {!complete ? "–" : hasNG ? "NG" : gpa.toFixed(2)}
          </p>
          <p className="text-muted-foreground text-sm">
            {!complete
              ? `Enter all marks (${entered.length} of ${SUBJECTS.length})`
              : hasNG
                ? "One or more subjects are Not Graded."
                : "Simple average of all subjects."}
          </p>
        </div>
        <div>
          <p className="text-muted-foreground text-sm">Percentage</p>
          <p className="text-3xl font-bold text-slate-900">
            {complete ? `${percentage.toFixed(2)}%` : "–"}
          </p>
          <p className="text-muted-foreground text-sm">Average of all marks.</p>
        </div>
        <button
          type="button"
          onClick={() => setMarks(SUBJECTS.map(() => ""))}
          className="bg-primary text-primary-foreground rounded-md px-4 py-2 text-sm"
        >
          Reset
        </button>
      </div>

      <h2 className="pt-4 text-center text-2xl font-bold text-slate-900">Grade Sheet</h2>
      <div className={card}>
        <table className="w-full min-w-120 text-sm md:text-base">
          <thead className={head}>
            <tr>
              {["Percent", "Grade", "Description", "Grade Point"].map((title) => (
                <th key={title} className={cell}>
                  {title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SCALE.map(([, grade, description, point, range]) => (
              <tr key={grade} className="border-t">
                <td className={cell}>{range}</td>
                <td className={cell}>{grade}</td>
                <td className={cell}>{description}</td>
                <td className={cell}>{point.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
