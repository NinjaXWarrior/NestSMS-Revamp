"use client";

import { Palette } from "lucide-react";
import { ActualLoginPreview } from "../ActualLoginPreview";

interface RebrandingStageProps {
  onOpenStudio: () => void;
}

export function RebrandingStage({ onOpenStudio }: RebrandingStageProps) {
  return (
    <div className="rounded-[2rem] border border-slate-200/80 bg-white p-7 font-sans shadow-[0_24px_60px_-24px_rgba(15,23,42,0.12)] sm:p-8">
      <div className="space-y-5">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-lg font-bold text-slate-900">Configure your system</p>
            <p className="mt-0.5 text-sm text-slate-600">Preview your custom login domain.</p>
          </div>
          <button
            type="button"
            onClick={onOpenStudio}
            className="bg-primary hover:bg-primary/90 inline-flex shrink-0 items-center gap-1.5 rounded-full px-4.5 py-2.5 text-[13px] font-semibold text-white transition-colors"
          >
            <Palette className="size-4" aria-hidden="true" />
            Open studio
          </button>
        </div>

        {/* Split Card: Actual Login Page Left + Read-Only Inspector & Switcher Right */}
        <div className="grid grid-cols-1 overflow-hidden rounded-[1.5rem] border border-slate-200/90 md:grid-cols-[minmax(0,1fr)_235px] xl:grid-cols-[minmax(0,1fr)_255px]">
          <div className="flex flex-col border-b border-slate-200 bg-slate-50/75 p-4 md:border-r md:border-b-0">
            <ActualLoginPreview
              theme="realistic"
              brandName="Himalaya SMS"
              primaryColor="#2375e0"
              loginSubtitle="Sign in to your SMS portal."
              compact
            />
          </div>

          <div className="flex flex-col bg-white text-xs">
            <div className="divide-y divide-slate-100">
              <div className="p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  Live now
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900">Realistic layout</p>
                <p className="mt-0.5 text-slate-500">sms.yourcompany.com/login</p>
              </div>

              <div className="space-y-2 p-4">
                <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  Brand
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Logo</span>
                  <span className="font-medium text-slate-800">brand-logo.png</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Favicon</span>
                  <span className="font-medium text-slate-800">favicon.ico</span>
                </div>
              </div>

              <div className="space-y-2 p-4">
                <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  Colour
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Primary</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900 tabular-nums">
                    <span className="bg-primary size-3 rounded-sm" aria-hidden="true" />
                    #2375E0
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
