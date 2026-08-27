// app/sms-calculator/CharacterGrid.tsx
import { Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";

interface CharacterGridProps {
  analyzed: Array<{
    char: string;
    type: "gsm" | "gsm-ext" | "unicode";
  }>;
}

export default function CharacterGrid({ analyzed }: CharacterGridProps) {
  return (
    <div className="rounded-xl border-slate-100 bg-white p-4 shadow sm:p-8 lg:rounded-2xl">
      <div className="flex flex-wrap gap-1.5 font-mono">
        {analyzed.map((item, idx) => (
          <div
            key={idx}
            className={cn(
              "flex h-8 min-w-[2rem] items-center justify-center rounded px-2 text-sm",
              item.type === "gsm" && "bg-slate-100 text-slate-700",
              item.type === "gsm-ext" && "bg-blue-200 font-bold text-blue-900",
              item.type === "unicode" &&
                "border border-yellow-300 bg-yellow-200 font-bold text-yellow-900",
            )}
            title={item.char === "\n" ? "Newline" : item.char}
          >
            {item.char === "\n" ? "↵" : item.char === " " ? " " : item.char}
          </div>
        ))}
        {analyzed.length === 0 && (
          <Text variant="paragraphSmall" className="text-slate-400 italic">
            Type a message to see the analysis...
          </Text>
        )}
      </div>
    </div>
  );
}
