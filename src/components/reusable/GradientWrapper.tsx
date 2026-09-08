import React from "react";
import Image from "next/image";
import { ClassNameValue } from "tailwind-merge";
import { cn } from "@/lib/utils";

export default function GradientWrapper({
  children,
  src,
  rootClassName,
  imageClassName,
}: {
  children: React.ReactNode;
  src: string;
  rootClassName?: ClassNameValue;
  imageClassName?: ClassNameValue;
}) {
  return (
    <div className={cn("relative", rootClassName)}>
      <div className="pointer-events-none absolute inset-0 z-10">
        <Image
          src={src}
          alt="Gradient Background"
          fill
          className={cn("rounded-t-xl object-cover object-center", imageClassName)}
          aria-hidden="true"
        />
      </div>
      <div className="relative z-20">{children}</div>
    </div>
  );
}
