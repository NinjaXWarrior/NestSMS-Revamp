"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(MotionPathPlugin);

// dummy images — swap for real ones later
const DUMMY_IMAGES = [
  "/images/home/color.png",
  "/images/home/logo.png",
  "/images/home/messages.png",
  "/images/home/notice.png",
  "/images/home/speed.png",
  "/images/home/color.png",
  "/images/home/logo.png",
  "/images/home/messages.png",
  "/images/home/notice.png",
  "/images/home/speed.png",
];

interface FloatingIconProps {
  pathId: string;
  fromSrc: string;
  toSrc: string;
  delay?: number;
  duration?: number;
  size?: number;
}

function FloatingIcon({
  pathId,
  fromSrc,
  toSrc,
  delay = 0,
  duration = 12,
  size = 200,
}: FloatingIconProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgARef = useRef<HTMLImageElement>(null);
  const imgBRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const imgA = imgARef.current;
    const imgB = imgBRef.current;
    const pathEl = document.querySelector<SVGPathElement>(`#${pathId}`);
    if (!wrap || !imgA || !imgB || !pathEl) return;

    // reset state
    gsap.set(imgA, { autoAlpha: 1 });
    gsap.set(imgB, { autoAlpha: 0 });
    let swapped = false;

    const moveTween = gsap.to(wrap, {
      motionPath: {
        path: pathEl,
        align: pathEl,
        alignOrigin: [0.5, 0.5],
        start: 0,
        end: 1,
      },
      duration,
      delay,
      ease: "power1.inOut",
      repeat: -1,
      force3D: true,
      onUpdate() {
        const progress = this.progress();

        if (progress >= 0.5 && !swapped) {
          swapped = true;
          gsap.to(imgA, { autoAlpha: 0, duration: 0.35, ease: "power1.out" });
          gsap.to(imgB, { autoAlpha: 1, duration: 0.35, ease: "power1.out" });
        } else if (progress < 0.5 && swapped) {
          // loop restarted, reset crossfade
          swapped = false;
          gsap.to(imgA, { autoAlpha: 1, duration: 0.01 });
          gsap.to(imgB, { autoAlpha: 0, duration: 0.01 });
        }
      },
    });

    return () => {
      moveTween.kill();
    };
  }, [pathId, duration, delay]);

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none absolute top-0 -left-80 will-change-transform"
      style={{ width: size, height: size }}
    >
      <Image
        ref={imgARef}
        src={fromSrc}
        alt=""
        width={size}
        height={size}
        className="absolute inset-0 h-auto w-full object-cover transition-all duration-0"
      />
      <Image
        ref={imgBRef}
        src={toSrc}
        alt=""
        width={size}
        height={size}
        className="absolute inset-0 h-auto w-full object-cover opacity-0 transition-all duration-0"
      />
    </div>
  );
}

export default function FloatingPathIcons() {
  return (
    <div className="absolute inset-0 z-60 mt-30 hidden md:block">
      <FloatingIcon
        pathId="hero-path-1"
        fromSrc={DUMMY_IMAGES[0]}
        toSrc={DUMMY_IMAGES[1]}
        delay={0}
      />
      <FloatingIcon
        pathId="hero-path-2"
        fromSrc={DUMMY_IMAGES[2]}
        toSrc={DUMMY_IMAGES[3]}
        delay={1}
      />
      <FloatingIcon
        pathId="hero-path-3"
        fromSrc={DUMMY_IMAGES[4]}
        toSrc={DUMMY_IMAGES[5]}
        delay={2}
      />
    </div>
  );
}
