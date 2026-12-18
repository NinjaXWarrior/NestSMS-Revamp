"use client";

import { useState } from "react";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  calculateGpa,
  gradeFromMarks,
  parseGrade,
  type GpaResult,
  type MarksResult,
} from "@/lib/gpa/gpa";
import { cn } from "@/lib/utils";
import GradeInput from "./GradeInput";

// Default credit hours, checked against the CDC secondary curriculum (2076/2077 BS):
// Class 10 has 32 credit hours over 7 subjects, Classes 11 and 12 have 27 over 6.
// Students can type their own; a typed value is kept when the subject changes.
const LEVELS = {
  "10": {
    label: "Class 10 (SEE)",
    compulsory: {
      Nepali: 5,
      English: 5,
      "Compulsory Mathematics": 5,
      "Science and Technology": 5,
      "Social Studies": 4,
    },
    optionalCredits: 4,
    optionalSlots: 2,
    groups: {
      Optional: [
        "Optional Mathematics",
        "Computer Science",
        "Economics",
        "Accountancy",
        "Education",
      ],
    },
  },
  "11": {
    label: "Class 11",
    // The third compulsory subject is Social Studies and Life Skills or Mathematics, by stream.
    compulsory: { Nepali: 3, English: 4, "Social Studies and Life Skills": 5, Mathematics: 5 },
    optionalCredits: 5,
    optionalSlots: 3,
    groups: {},
  },
  "12": {
    label: "Class 12",
    compulsory: { Nepali: 3, English: 4, "Social Studies and Life Skills": 5, Mathematics: 5 },
    optionalCredits: 5,
    optionalSlots: 3,
    groups: {},
  },
} as const;

// Stream subjects offered in the dropdown for Class 11 and 12.
const STREAMS: Record<string, readonly string[]> = {
  Science: ["Physics", "Chemistry", "Biology", "Mathematics", "Computer Science"],
  Management: [
    "Accountancy",
    "Economics",
    "Business Studies",
    "Business Mathematics",
    "Hotel Management",
  ],
  Humanities: ["Sociology", "Psychology", "Mass Communication", "Geography", "Political Science"],
  Education: ["Education", "Psychology", "Health and Physical Education"],
  Law: ["Legal Studies", "Political Science", "Sociology"],
};

type Level = keyof typeof LEVELS;
type Mode = "marks" | "grade";
type Row = {
  id: number;
  subject: string;
  custom: string;
  grade: string;
  theory: string;
  theoryFull: string;
  practical: string;
  practicalFull: string;
  credits: string;
  /** True once the student types credit hours, so picking a subject no longer overwrites them. */
  creditsEdited: boolean;
};

const CUSTOM = "__custom";
let nextId = 0;
const newRow = (subject = "", credits = ""): Row => ({
  id: nextId++,
  subject,
  custom: "",
  grade: "",
  theory: "",
  theoryFull: "75",
  practical: "",
  practicalFull: "25",
  credits,
  creditsEdited: false,
});

const compulsoryOf = (level: Level): Record<string, number> => LEVELS[level].compulsory;
const creditsFor = (level: Level, subject: string) =>
  String(compulsoryOf(level)[subject] ?? LEVELS[level].optionalCredits);

/** Compulsory subjects (Mathematics is the alternative, so it is left out) plus empty optional slots. */
const rowsFor = (level: Level) => [
  ...Object.entries(compulsoryOf(level))
    .filter(([subject]) => level === "10" || subject !== "Mathematics")
    .map(([subject, credits]) => newRow(subject, String(credits))),
  ...Array.from({ length: LEVELS[level].optionalSlots }, () =>
    newRow("", String(LEVELS[level].optionalCredits)),
  ),
];

// Matches the inputs on the other tools: 1.5px slate border, primary on focus.
const field =
  "h-10 w-full rounded-lg border-[1.5px] border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-primary focus:outline-none aria-invalid:border-red-400";
const numberPattern = /^\d{0,3}(\.\d{0,2})?$/;

/** Theory or practical: obtained marks with an editable "out of" beside it. */
function MarkField({
  label,
  value,
  full,
  onValue,
  onFull,
  invalid,
}: {
  label: string;
  value: string;
  full: string;
  onValue: (v: string) => void;
  onFull: (v: string) => void;
  invalid: boolean;
}) {
  return (
    <div
      className={cn(
        "focus-within:border-primary flex h-10 items-center rounded-lg border-[1.5px] border-slate-200 bg-white text-sm transition-colors",
        invalid && "border-red-400",
      )}
    >
      <input
        aria-label={label}
        aria-invalid={invalid}
        inputMode="decimal"
        placeholder="0"
        value={value}
        onChange={(e) => numberPattern.test(e.target.value) && onValue(e.target.value)}
        className="w-full min-w-0 bg-transparent pl-3 text-slate-900 placeholder:text-slate-400 focus:outline-none"
      />
      <span className="text-slate-400">/</span>
      <input
        aria-label={`${label}, full marks`}
        inputMode="decimal"
        value={full}
        onChange={(e) => numberPattern.test(e.target.value) && onFull(e.target.value)}
        className="w-9 shrink-0 bg-transparent pr-2 pl-1 text-slate-500 focus:outline-none"
      />
    </div>
  );
}

const marksOf = (r: Row): MarksResult | undefined =>
  r.theory === "" || (r.practical === "" && Number(r.practicalFull) > 0)
    ? undefined
    : gradeFromMarks({
        theory: Number(r.theory),
        theoryFull: Number(r.theoryFull),
        practical: Number(r.practicalFull) > 0 ? Number(r.practical) : 0,
        practicalFull: Number(r.practicalFull || 0),
      });

// Marks were typed but don't make sense (above full marks, or full marks of 0).
const marksInvalid = (r: Row) =>
  r.theory !== "" && (r.practical !== "" || Number(r.practicalFull) === 0) && !marksOf(r);

export default function GpaCalculator() {
  const [level, setLevel] = useState<Level>("10");
  const [mode, setMode] = useState<Mode>("marks");
  const [rows, setRows] = useState<Row[]>(() => rowsFor("10"));
  const [result, setResult] = useState<GpaResult | null>(null);

  const groups: Record<string, readonly string[]> = {
    Compulsory: Object.keys(compulsoryOf(level)),
    ...(level === "10" ? LEVELS["10"].groups : STREAMS),
  };
  // Lets the trigger show "Custom subject" rather than the internal value.
  const subjectLabels: Record<string, string> = {
    [CUSTOM]: "Custom subject",
    ...Object.fromEntries(
      Object.values(groups)
        .flat()
        .map((sub) => [sub, sub]),
    ),
  };

  const update = (id: number, patch: Partial<Row>) => {
    setRows((current) => current.map((r) => (r.id === id ? { ...r, ...patch } : r)));
    setResult(null);
  };
  const switchLevel = (next: Level) => {
    setLevel(next);
    setRows(rowsFor(next));
    setResult(null);
  };

  // Grade point for a row in the current mode: a number, null for NG, undefined when unfinished.
  const pointOf = (r: Row) => (mode === "marks" ? marksOf(r)?.grade.point : parseGrade(r.grade));
  const isComplete = (r: Row) =>
    r.subject !== "" &&
    (r.subject !== CUSTOM || r.custom.trim() !== "") &&
    pointOf(r) !== undefined &&
    Number(r.credits) > 0;
  const ready = rows.length > 0 && rows.every(isComplete);

  const calculate = () =>
    setResult(calculateGpa(rows.map((r) => ({ point: pointOf(r)!, credits: Number(r.credits) }))));

  const columns =
    mode === "marks"
      ? "md:grid-cols-[minmax(0,1fr)_7.5rem_7.5rem_6.5rem_4.5rem_2.5rem]"
      : "md:grid-cols-[minmax(0,1fr)_8rem_5rem_2.5rem]";

  return (
    <div className="relative z-10 mx-auto grid max-w-6xl overflow-hidden rounded-[10px] border border-slate-200 bg-white/80 backdrop-blur-sm md:rounded-3xl lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="space-y-5 p-4 sm:p-6 2xl:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p id="gpa-level" className="text-sm font-medium text-slate-700">
              Class
            </p>
            <Segmented
              labelledBy="gpa-level"
              value={level}
              onChange={(v) => switchLevel(v as Level)}
              options={(Object.keys(LEVELS) as Level[]).map((k) => [k, LEVELS[k].label])}
            />
          </div>
          <div className="space-y-2">
            <p id="gpa-mode" className="text-sm font-medium text-slate-700">
              Calculate from
            </p>
            <Segmented
              labelledBy="gpa-mode"
              value={mode}
              onChange={(v) => {
                setMode(v as Mode);
                setResult(null);
              }}
              options={[
                ["marks", "Marks"],
                ["grade", "Grades"],
              ]}
            />
          </div>
        </div>

        <p className="text-sm text-slate-600">
          {mode === "marks"
            ? "Enter theory and practical marks for each subject; the total sets its grade. Change the full marks if yours differ, and set practical to 0 for a theory-only subject."
            : "Pick a letter grade or type its grade point (0 to 4) for each subject."}{" "}
          Credit hours are filled in from the CDC and NEB curriculum; change them to match your
          grade sheet.
        </p>

        <div>
          <div
            className={cn(
              "hidden gap-2 px-1 pb-2 text-xs font-semibold tracking-wide text-slate-500 uppercase md:grid",
              columns,
            )}
          >
            <span>Subject</span>
            {mode === "marks" ? (
              <>
                <span>Theory</span>
                <span>Practical</span>
                <span>Total</span>
              </>
            ) : (
              <span>Grade</span>
            )}
            <span>Credits</span>
          </div>

          <ul className="space-y-3 md:space-y-2">
            {rows.map((row, i) => {
              const n = i + 1;
              const marks = marksOf(row);
              const remove = () => {
                setRows((current) => current.filter((r) => r.id !== row.id));
                setResult(null);
              };
              return (
                <li
                  key={row.id}
                  className={cn(
                    "grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-white p-3 md:rounded-none md:border-0 md:bg-transparent md:p-0",
                    columns,
                  )}
                >
                  <div className="col-span-2 space-y-2 md:col-span-1">
                    <div className="flex gap-2">
                      <Select
                        items={subjectLabels}
                        value={row.subject || null}
                        modal={false}
                        onValueChange={(subject) =>
                          subject &&
                          update(row.id, {
                            subject,
                            ...(!row.creditsEdited && { credits: creditsFor(level, subject) }),
                          })
                        }
                      >
                        <SelectTrigger
                          aria-label={`Subject ${n}`}
                          className="focus-visible:border-primary h-10! w-full min-w-0 rounded-lg border-[1.5px] border-slate-200 bg-white px-3 text-sm text-slate-900 focus-visible:ring-0"
                        >
                          <SelectValue placeholder="Select optional subject" />
                        </SelectTrigger>
                        <SelectContent
                          alignItemWithTrigger={false}
                          sideOffset={4}
                          className="max-h-80 min-w-56 rounded-xl bg-white p-1 shadow-lg ring-slate-900/10"
                        >
                          {Object.entries(groups).map(([group, subjects], gi) => (
                            <SelectGroup key={group} className="p-0">
                              {gi > 0 && <SelectSeparator className="my-1" />}
                              <SelectLabel className="px-2 pt-1.5 pb-1 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                                {group}
                              </SelectLabel>
                              {subjects.map((s) => (
                                <SelectItem
                                  key={s}
                                  value={s}
                                  className="focus:text-primary rounded-md px-2 py-1.5 text-slate-700 focus:bg-blue-50"
                                >
                                  {s}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          ))}
                          <SelectSeparator className="my-1" />
                          <SelectItem
                            value={CUSTOM}
                            className="text-primary focus:text-primary rounded-md px-2 py-1.5 font-medium focus:bg-blue-50"
                          >
                            <Plus className="size-3.5" aria-hidden="true" />
                            Custom subject
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      {/* On phones the remove button sits beside the subject instead of on its own row. */}
                      <button
                        type="button"
                        aria-label={`Remove subject ${n}`}
                        onClick={remove}
                        className="flex size-10 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 md:hidden"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                    {row.subject === CUSTOM && (
                      <input
                        aria-label={`Custom subject ${n} name`}
                        placeholder="Subject name"
                        value={row.custom}
                        onChange={(e) => update(row.id, { custom: e.target.value })}
                        className={field}
                      />
                    )}
                  </div>

                  {mode === "marks" ? (
                    <>
                      <MarkField
                        label={`Theory marks for subject ${n}`}
                        value={row.theory}
                        full={row.theoryFull}
                        onValue={(theory) => update(row.id, { theory })}
                        onFull={(theoryFull) => update(row.id, { theoryFull })}
                        invalid={marksInvalid(row)}
                      />
                      <MarkField
                        label={`Practical marks for subject ${n}`}
                        value={row.practical}
                        full={row.practicalFull}
                        onValue={(practical) => update(row.id, { practical })}
                        onFull={(practicalFull) => update(row.id, { practicalFull })}
                        invalid={marksInvalid(row)}
                      />
                      <div
                        aria-label={`Total for subject ${n}`}
                        className="flex h-10 items-center justify-between rounded-lg bg-slate-50 px-3 text-sm"
                      >
                        <span className="text-slate-700 tabular-nums">
                          {marks ? `${+marks.total.toFixed(2)} / ${+marks.full.toFixed(2)}` : "-"}
                        </span>
                        <span
                          className={cn(
                            "font-semibold",
                            marks?.grade.grade === "NG" ? "text-red-600" : "text-primary",
                          )}
                        >
                          {marks?.grade.grade ?? ""}
                        </span>
                      </div>
                    </>
                  ) : (
                    <GradeInput
                      label={`Grade or grade point for subject ${n}`}
                      value={row.grade}
                      invalid={row.grade.trim() !== "" && parseGrade(row.grade) === undefined}
                      onChange={(grade) => update(row.id, { grade })}
                      className={field}
                    />
                  )}

                  <input
                    aria-label={`Credit hours for subject ${n}`}
                    inputMode="decimal"
                    placeholder="Hours"
                    value={row.credits}
                    onChange={(e) =>
                      /^\d{0,2}(\.\d{0,2})?$/.test(e.target.value) &&
                      update(row.id, { credits: e.target.value, creditsEdited: true })
                    }
                    className={field}
                  />
                  <button
                    type="button"
                    aria-label={`Remove subject ${n}`}
                    onClick={remove}
                    className="hidden size-10 items-center justify-center justify-self-end rounded-lg text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 md:flex"
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => {
            setRows((current) => [...current, newRow("", String(LEVELS[level].optionalCredits))]);
            setResult(null);
          }}
          className="text-primary hover:border-primary flex h-10 w-full items-center justify-center gap-2 rounded-lg border-[1.5px] border-dashed border-slate-300 text-sm font-medium transition-colors hover:bg-blue-50/50"
        >
          <Plus className="size-4" aria-hidden="true" />
          Add Optional Subject
        </button>
      </div>

      <div className="flex flex-col justify-center gap-5 bg-[#E0F2FE] p-6 text-center lg:p-8">
        <p className="text-lg font-semibold text-slate-900">Your estimated GPA</p>
        <div aria-live="polite" className="space-y-2">
          <p
            className={cn(
              "text-5xl font-bold tabular-nums",
              result ? "text-slate-900" : "text-slate-300",
            )}
          >
            {result?.kind === "gpa" ? result.gpa.toFixed(2) : result?.kind === "ng" ? "NG" : "0.00"}
            <span className="ml-1 text-lg font-medium text-slate-500">/ 4.00</span>
          </p>
          <p className="text-sm text-slate-600">
            {result?.kind === "gpa"
              ? `Across ${rows.length} subjects and ${result.credits} credit hours.`
              : result?.kind === "ng"
                ? "At least one subject is Not Graded (NG), so no overall GPA is awarded."
                : ready
                  ? "Ready. Press Calculate GPA to see your result."
                  : `${rows.filter(isComplete).length} of ${rows.length} subjects filled in.`}
          </p>
        </div>
        <div className="space-y-2">
          <Button type="button" size="lg" disabled={!ready} onClick={calculate} className="w-full">
            Calculate GPA
          </Button>
          <button
            type="button"
            onClick={() => switchLevel(level)}
            className="flex h-10 w-full items-center justify-center gap-1.5 rounded-lg text-sm font-medium text-slate-600 transition-colors hover:bg-white/60"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Reset
          </button>
        </div>
        <p className="text-xs text-slate-500">
          An estimate on Nepal&apos;s 4.0 scale, not your official SEE or NEB result.
        </p>
      </div>
    </div>
  );
}

function Segmented({
  labelledBy,
  value,
  onChange,
  options,
}: {
  labelledBy: string;
  value: string;
  onChange: (value: string) => void;
  options: [string, string][];
}) {
  return (
    <div
      role="group"
      aria-labelledby={labelledBy}
      className="inline-flex rounded-full border border-slate-200 bg-white p-1"
    >
      {options.map(([key, label]) => (
        <button
          key={key}
          type="button"
          aria-pressed={value === key}
          onClick={() => onChange(key)}
          className={cn(
            "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
            value === key ? "bg-primary text-white" : "text-slate-600 hover:text-slate-900",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
