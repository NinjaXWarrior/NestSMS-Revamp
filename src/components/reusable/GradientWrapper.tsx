import React from "react";
import Image from "next/image";
import { ClassNameValue } from "tailwind-merge";
import { cn } from "@/lib/utils";

export default function GradientWrapper({
  children,
  src,
  rootClassName,
}: {
  children: React.ReactNode;
  src: string;
  rootClassName?: ClassNameValue;
}) {
  return (
    <div className={cn("relative", rootClassName)}>
      <div className="pointer-events-none absolute inset-0 z-10">
        <Image
          src={src}
          alt="Gradient Background"
          fill
          className="object-cover object-center"
          aria-hidden="true"
        />
      </div>
      <div className="relative z-20">{children}</div>
    </div>
  );
}
