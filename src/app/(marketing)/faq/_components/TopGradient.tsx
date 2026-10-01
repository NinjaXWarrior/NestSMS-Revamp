import Image from "next/image";
import { cn } from "@/lib/utils";

export default function TopGradient({ className }: { className?: string }) {
  return (
    <>
      <div
        className={cn(
          "absolute top-0 right-0 left-0 z-30 hidden h-screen overflow-hidden bg-linear-to-t from-white sm:block lg:top-2 lg:right-2 lg:left-2 lg:rounded-t-2xl",
          className,
        )}
      />
      <div
        className={cn(
          "absolute top-0 right-0 left-0 z-20 hidden h-screen overflow-hidden from-[#AACEFF] via-[#AACEFF]/20 sm:block lg:top-2 lg:right-2 lg:left-2 lg:rounded-t-2xl lg:bg-linear-to-b",
          className,
        )}
      >
        <Image
          src={"/images/shared/backgrounds/sms_background.avif"}
          alt=""
          width={1920}
          height={1080}
          className="w-full!"
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          quality={60}
          aria-hidden="true"
        />
      </div>

      <div
        className={cn(
          "absolute top-0 right-0 left-0 h-screen bg-linear-to-b from-[#AACEFF] sm:hidden!",
          className,
        )}
      ></div>
    </>
  );
}
