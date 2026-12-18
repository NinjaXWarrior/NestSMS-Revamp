import { describe, expect, test } from "bun:test";
import { calculateGpa, gradeForPercent, gradeFromMarks, parseGrade } from "./gpa";

describe("calculateGpa", () => {
  test("matches the worked example: 74 / 20 = 3.70", () => {
    const result = calculateGpa([
      { point: 4, credits: 4 },
      { point: 3.6, credits: 3 },
      { point: 3.2, credits: 4 },
      { point: 3.6, credits: 4 },
      { point: 4, credits: 5 },
    ]);
    expect(result.kind).toBe("gpa");
    if (result.kind === "gpa") {
      expect(result.gpa).toBeCloseTo(3.7, 10);
      expect(result.credits).toBe(20);
    }
  });

  test("weights by credit hours, not a plain average", () => {
    const result = calculateGpa([
      { point: 4, credits: 1 },
      { point: 2, credits: 3 },
    ]);
    expect(result).toEqual({ kind: "gpa", gpa: 2.5, credits: 4 });
  });

  test("any NG means no overall GPA", () => {
    expect(
      calculateGpa([
        { point: 4, credits: 4 },
        { point: null, credits: 4 },
      ]),
    ).toEqual({
      kind: "ng",
    });
  });
});

describe("parseGrade", () => {
  test("accepts letter grades in any case", () => {
    expect(parseGrade("A+")).toBe(4);
    expect(parseGrade(" b+ ")).toBe(3.2);
    expect(parseGrade("ng")).toBeNull();
  });

  test("accepts grade points from 0 to 4", () => {
    expect(parseGrade("3.6")).toBe(3.6);
    expect(parseGrade("4")).toBe(4);
    expect(parseGrade("0")).toBe(0);
    expect(parseGrade("2.75")).toBe(2.75);
  });

  test("rejects anything else", () => {
    for (const bad of ["", "4.1", "5", "-1", "3.", "3.666", "E", "abc"]) {
      expect(parseGrade(bad)).toBeUndefined();
    }
  });
});

describe("gradeFromMarks", () => {
  const marks = (theory: number, practical: number, theoryFull = 75, practicalFull = 25) =>
    gradeFromMarks({ theory, theoryFull, practical, practicalFull });

  test("totals theory and practical, then grades the percentage", () => {
    const r = marks(60, 22);
    expect(r?.total).toBe(82);
    expect(r?.full).toBe(100);
    expect(r?.percent).toBe(82);
    expect(r?.grade.grade).toBe("A");
  });

  test("grade boundaries follow the scale", () => {
    expect(gradeForPercent(90).grade).toBe("A+");
    expect(gradeForPercent(89.99).grade).toBe("A");
    expect(gradeForPercent(35).grade).toBe("D");
    expect(gradeForPercent(34.99).grade).toBe("NG");
  });

  test("NG when theory is below 35% even if the total passes", () => {
    expect(marks(20, 25)?.grade.grade).toBe("NG"); // theory 26.7%, total 45%
  });

  test("NG when practical is below 40%", () => {
    expect(marks(70, 9)?.grade.grade).toBe("NG"); // practical 36%, total 79%
  });

  test("theory-only subjects use practicalFull 0", () => {
    expect(marks(91, 0, 100, 0)?.grade.grade).toBe("A+");
  });

  test("rejects marks above full marks or negative", () => {
    expect(marks(80, 20)).toBeUndefined();
    expect(marks(60, 26)).toBeUndefined();
    expect(marks(-1, 20)).toBeUndefined();
    expect(marks(NaN, 20)).toBeUndefined();
  });
});
