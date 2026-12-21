"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

interface FeatureVideoPlayerProps {
  src: string;
  label: string;
}

const FALLBACK_POSTER = "/images/features/poster.png";

// Module-level active-video store so starting any feature video automatically
// pauses or stops whichever video was playing elsewhere on the page.
let activeVideoId: string | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return activeVideoId;
}

function getServerSnapshot() {
  return null;
}

function setActiveVideo(id: string | null) {
  if (activeVideoId === id) return;
  activeVideoId = id;
  listeners.forEach((listener) => listener());
}

function clearActiveVideoIfMatch(id: string) {
  if (activeVideoId === id) {
    setActiveVideo(null);
  }
}

function getGoogleDriveFileId(src: string): string | null {
  const match = src.match(/https?:\/\/drive\.google\.com\/file\/d\/([^/?#]+)/i);
  return match ? match[1] : null;
}

export function FeatureVideoPlayer({ src, label }: FeatureVideoPlayerProps) {
  const instanceId = useId();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStartedNative, setHasStartedNative] = useState(false);
  const [thumbnailFailed, setThumbnailFailed] = useState(false);

  const currentActiveId = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isActive = currentActiveId === instanceId;

  const driveId = getGoogleDriveFileId(src);
  const useRemoteThumbnail = Boolean(driveId && !thumbnailFailed);
  const posterSrc = useRemoteThumbnail
    ? `https://drive.google.com/thumbnail?id=${driveId}&sz=w1280`
    : FALLBACK_POSTER;

  useEffect(() => {
    if (!isActive && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
  }, [isActive]);

  useEffect(() => {
    return () => {
      clearActiveVideoIfMatch(instanceId);
    };
  }, [instanceId]);

  const handlePlayClick = () => {
    setActiveVideo(instanceId);
    if (!driveId) {
      setHasStartedNative(true);
    }
  };

  if (driveId && isActive) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-950 shadow-sm ring-1 ring-slate-200/80">
        <iframe
          src={`https://drive.google.com/file/d/${driveId}/preview?autoplay=1`}
          title={label}
          allow="autoplay; fullscreen"
          allowFullScreen
          className="pointer-events-auto h-full w-full border-0"
        />
      </div>
    );
  }

  if (!driveId && hasStartedNative) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#f0f2f5] shadow-sm ring-1 ring-slate-200/80">
        <video
          ref={videoRef}
          src={src}
          controls
          autoPlay
          playsInline
          poster={FALLBACK_POSTER}
          aria-label={label}
          onPlay={() => setActiveVideo(instanceId)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handlePlayClick}
      aria-label={`Play ${label}`}
      className="group relative aspect-video w-full overflow-hidden rounded-xl bg-[#f0f2f5] text-left shadow-sm ring-1 ring-slate-200/80 transition-shadow duration-300 hover:shadow-md"
    >
      <Image
        src={posterSrc}
        alt=""
        fill
        unoptimized={useRemoteThumbnail}
        // Google rejects Drive thumbnails (HTTP 429) when the request carries our site as referrer.
        referrerPolicy={useRemoteThumbnail ? "no-referrer" : undefined}
        sizes="(min-width: 1024px) 75vw, 100vw"
        onError={useRemoteThumbnail ? () => setThumbnailFailed(true) : undefined}
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-slate-950/55 via-slate-950/15 to-slate-950/10 transition-colors duration-300 group-hover:from-slate-950/45"
      />
      {/* YouTube-style play button: rounded rectangle with a white triangle, in the brand colour. */}
      <span
        aria-hidden="true"
        className="bg-primary-gradient absolute top-1/2 left-1/2 flex h-12 w-17 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[14px] text-white shadow-[0_10px_28px_rgba(15,23,42,0.35)] transition-transform duration-300 ease-out group-hover:scale-110 group-active:scale-95 motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:h-14 sm:w-20 sm:rounded-2xl"
      >
        <svg viewBox="0 0 24 24" className="ml-0.5 size-6 sm:size-7" fill="currentColor">
          <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
        </svg>
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-slate-950/55 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/20 backdrop-blur-md sm:bottom-4 sm:left-4"
      >
        <Play className="size-3 fill-current" aria-hidden="true" />
        Watch video
      </span>
    </button>
  );
}
