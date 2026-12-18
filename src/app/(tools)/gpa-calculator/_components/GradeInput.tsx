"use client";

import { Autocomplete } from "@base-ui/react/autocomplete";
import { ChevronDown } from "lucide-react";
import { GRADES } from "@/lib/gpa/gpa";
import { cn } from "@/lib/utils";

const LETTERS = GRADES.map((g) => g.grade);
const PERFORMANCE: Record<string, string> = {
  "A+": "Outstanding",
  A: "Excellent",
  "B+": "Very good",
  B: "Good",
  "C+": "Satisfactory",
  C: "Acceptable",
  D: "Basic",
  NG: "Not graded",
};

/** Type a letter grade or a grade point from 0 to 4, or pick a letter grade from the list. */
export default function GradeInput({
  value,
  onChange,
  invalid,
  label,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  invalid: boolean;
  label: string;
  className: string;
}) {
  return (
    // filter={null}: the list is short, so always show every grade, even while a number is typed.
    <Autocomplete.Root
      items={LETTERS}
      filter={null}
      value={value}
      onValueChange={onChange}
      openOnInputClick
    >
      <div className="relative">
        <Autocomplete.Input
          aria-label={label}
          aria-invalid={invalid}
          placeholder="Grade"
          className={cn(className, "pr-8 aria-invalid:border-red-400 aria-invalid:ring-red-100")}
        />
        <Autocomplete.Trigger
          aria-label="Show grades"
          className="absolute inset-y-0 right-0 flex w-8 items-center justify-center text-slate-400 hover:text-slate-600"
        >
          <ChevronDown className="size-4" aria-hidden="true" />
        </Autocomplete.Trigger>
      </div>
      <Autocomplete.Portal>
        <Autocomplete.Positioner className="isolate z-100" sideOffset={4} align="end">
          <Autocomplete.Popup className="max-h-(--available-height) w-64 max-w-(--available-width) origin-(--transform-origin) overflow-hidden rounded-lg bg-white shadow-lg ring-1 ring-slate-900/10 transition-[transform,opacity] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            <p className="border-b border-slate-100 px-3 py-2 text-xs text-slate-500">
              Pick a grade or type a grade point (0 to 4)
            </p>
            <Autocomplete.List className="max-h-72 overflow-y-auto overscroll-contain p-1">
              {(grade: string) => {
                const point = GRADES.find((g) => g.grade === grade)?.point;
                return (
                  <Autocomplete.Item
                    key={grade}
                    value={grade}
                    className="flex cursor-default items-center gap-3 rounded-md px-2 py-1.5 text-sm text-slate-700 outline-none select-none data-highlighted:bg-blue-50 data-highlighted:text-slate-900"
                  >
                    <span className="w-7 font-semibold text-slate-900">{grade}</span>
                    <span className="flex-1 text-slate-500">{PERFORMANCE[grade]}</span>
                    <span className="text-primary font-medium tabular-nums">
                      {point == null ? "" : point.toFixed(1)}
                    </span>
                  </Autocomplete.Item>
                );
              }}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  );
}
