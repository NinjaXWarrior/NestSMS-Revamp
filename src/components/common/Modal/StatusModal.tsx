"use client";

import { memo } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";

interface StatusModalProps {
  open: boolean;
  type: "success" | "error" | string;
  message: string;
  onClose: () => void;
}

function StatusModal({ open, type, message, onClose }: StatusModalProps) {
  if (!open) return null;

  const isSuccess = type === "success";
  const StatusIcon = isSuccess ? CircleCheck : CircleAlert;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 p-4 text-center">
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex w-full items-center justify-center gap-4">
          <div className="flex w-full flex-col items-center justify-center">
            <StatusIcon className={`${isSuccess ? "text-green-600" : "text-red-600"} size-10`} />
            <p className="mt-4 text-lg font-semibold text-slate-900">
              {isSuccess ? "Request sent" : "Submission failed"}
            </p>
            <p className="mt-2 text-sm text-slate-600">{message}</p>
          </div>
        </div>
        <div className="absolute top-0 right-0 z-50! flex translate-x-1/2 -translate-y-1/2 justify-center">
          <button
            type="button"
            onClick={onClose}
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-base font-semibold shadow transition-transform hover:scale-105 hover:text-red-500"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
              <path d="M0 0h24v24H0z" fill="none" />
              <path
                fill="currentColor"
                d="M6.4 19L5 17.6l5.6-5.6L5 6.4L6.4 5l5.6 5.6L17.6 5L19 6.4L13.4 12l5.6 5.6l-1.4 1.4l-5.6-5.6z"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(StatusModal);
