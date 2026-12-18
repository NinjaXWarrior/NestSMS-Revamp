import Image from "next/image";
import { cn } from "@/lib/utils";
import { CHRISTMAS_OFFER } from "./config";
import "./waving-santa.css";

/**
 * Santa standing at the hero dashboard's corner, waving, with an offer message that pops in.
 * The arm is a separate image rotated from the shoulder; it sits behind the body so the
 * sleeve's open end is hidden. Box and positions come from the 1650x2160 layout the two
 * images were lined up in.
 */
export default function WavingSanta({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-[1650/2160]", className)}>
      <Image
        src="/images/christmas/waving-santa-arm.webp"
        alt=""
        aria-hidden="true"
        width={191}
        height={262}
        className="ws-arm absolute top-[9.26%] left-[62.42%] w-[34.73%]"
      />
      <Image
        src="/images/christmas/waving-santa-body.webp"
        alt=""
        aria-hidden="true"
        width={415}
        height={720}
        className="absolute top-0 left-0 w-[75.39%] drop-shadow-[0_18px_24px_rgb(15_23_42/0.25)]"
      />

      {/* Reads as an SMS from Santa: sender, time, message, link. The squared bottom-right
          corner is the chat tail, pointing back at him. */}
      <div className="ws-bubble absolute -right-[70%] bottom-[88%] w-56 rounded-2xl rounded-br-sm bg-gray-50 px-4 py-3 text-left shadow-[0_12px_32px_-12px_rgb(15_23_42/0.3)] ring-1 ring-slate-900/[0.06]">
        <p className="flex items-baseline justify-between text-xs">
          <span className="font-semibold text-slate-900">Santa</span>
          <span className="text-slate-400">now</span>
        </p>
        <p className="mt-1 text-sm leading-snug text-slate-700">
          Bringing gifts for everyone this December: bulk SMS at{" "}
          <strong className="font-semibold text-slate-900">Rs 0.48</strong> per credit.
        </p>
        <a
          href={CHRISTMAS_OFFER.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary mt-2 inline-block text-sm font-semibold underline-offset-2 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Get offer now
        </a>
      </div>
    </div>
  );
}
