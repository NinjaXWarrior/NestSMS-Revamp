/** Nepal's school-level letter grades (SEE and NEB), best first. */
export const GRADES = [
  { grade: "A+", point: 4.0, min: 90 },
  { grade: "A", point: 3.6, min: 80 },
  { grade: "B+", point: 3.2, min: 70 },
  { grade: "B", point: 2.8, min: 60 },
  { grade: "C+", point: 2.4, min: 50 },
  { grade: "C", point: 2.0, min: 40 },
  { grade: "D", point: 1.6, min: 35 },
  { grade: "NG", point: null, min: 0 },
] as const;

export type GradeInfo = (typeof GRADES)[number];

/** Letter grade for a percentage (0 to 100). */
export function gradeForPercent(percent: number): GradeInfo {
  return GRADES.find((g) => percent >= g.min)!;
}

// Below either minimum, a subject is Not Graded regardless of its total.
const MIN_THEORY_PERCENT = 35;
const MIN_PRACTICAL_PERCENT = 40;

export type MarksResult = { total: number; full: number; percent: number; grade: GradeInfo };

/**
 * Grades one subject from its theory and practical marks. Set practicalFull to 0 for a
 * theory-only subject. Returns undefined when a mark is missing, negative or above its full marks.
 */
export function gradeFromMarks(m: {
  theory: number;
  theoryFull: number;
  practical: number;
  practicalFull: number;
}): MarksResult | undefined {
  const { theory, theoryFull, practical, practicalFull } = m;
  if (![theory, theoryFull, practical, practicalFull].every(Number.isFinite)) return undefined;
  if (theoryFull <= 0 || practicalFull < 0) return undefined;
  if (theory < 0 || theory > theoryFull || practical < 0 || practical > practicalFull)
    return undefined;

  const total = theory + practical;
  const full = theoryFull + practicalFull;
  const percent = (total / full) * 100;
  const failed =
    (theory / theoryFull) * 100 < MIN_THEORY_PERCENT ||
    (practicalFull > 0 && (practical / practicalFull) * 100 < MIN_PRACTICAL_PERCENT);
  return {
    total,
    full,
    percent,
    grade: failed ? GRADES[GRADES.length - 1] : gradeForPercent(percent),
  };
}

export type GpaResult = { kind: "gpa"; gpa: number; credits: number } | { kind: "ng" };

/**
 * Reads a typed grade: a letter grade ("A+", "b", "NG") or a grade point from 0 to 4 with up to
 * two decimals ("3.6"). Returns the grade point, null for NG, or undefined when it isn't valid.
 */
export function parseGrade(input: string): number | null | undefined {
  const text = input.trim().toUpperCase();
  const letter = GRADES.find((g) => g.grade === text);
  if (letter) return letter.point;
  if (!/^\d(\.\d{1,2})?$/.test(text)) return undefined;
  const point = Number(text);
  return point <= 4 ? point : undefined;
}

/** Credit-weighted GPA: sum of (grade point × credit hours) ÷ total credit hours. Any NG (null) means no GPA is awarded. */
export function calculateGpa(rows: { point: number | null; credits: number }[]): GpaResult {
  let weighted = 0;
  let credits = 0;
  for (const { point, ...row } of rows) {
    if (point === null) return { kind: "ng" };
    weighted += point * row.credits;
    credits += row.credits;
  }
  return { kind: "gpa", gpa: credits ? weighted / credits : 0, credits };
}
