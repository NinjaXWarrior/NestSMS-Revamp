"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Loader2 } from "lucide-react";
import Icon from "@/components/common/icon";
import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { SAMPLE_CSV_FILES } from "@/constants/home";
import { cn } from "@/lib/utils";
import { UploadContactsTabProps } from "@/types/home";

const UploadContactsTab = ({
  isUploading,
  onUpload,
}: UploadContactsTabProps) => {
  const [isDragOver, setIsDragOver] = useState(false);

  // Handlers for the drop zone
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    // Simulate upload regardless of file type; in a real app you would process the file here
    onUpload();
  };

  // Handler for dragging sample CSV icons
  const handleSampleDragStart = (
    e: React.DragEvent<HTMLButtonElement>,
    filename: string
  ) => {
    e.dataTransfer.setData("text/plain", filename);
    e.dataTransfer.effectAllowed = "copy";
  };

  return (
    <section className="animate-fadeIn mx-auto flex max-w-3xl flex-col items-center">
      {/* Dotted Upload Drop Area */}
      <div
        className={cn(
          "relative w-full rounded-md border-2 border-dashed bg-white p-10 text-center backdrop-blur-sm transition-colors md:p-14",
          isDragOver ? "border-blue-500 bg-blue-50/50" : "border-slate-300"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <FlexColumn className="items-center justify-center">
          <FlexRow className="mb-6 flex items-center justify-center">
            <Image
              src="/images/home/files.svg"
              alt="Upload Icon"
              width={96}
              height={60}
              className="h-auto w-auto"
            />
          </FlexRow>

          {/* Upload Button */}
          <div className="inline-flex rounded-lg">
            <button
              type="button"
              onClick={onUpload}
              disabled={isUploading}
              className="bg-primary-nestsms flex items-center gap-2 rounded-l-sm px-6 py-4 text-white transition-colors hover:bg-blue-700 focus:outline-none"
            >
              {isUploading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Icon name="lucide:upload" className="h-4 w-4" />
              )}
              <Text
                variant="labelMedium"
                weight="semibold"
                className="text-white"
              >
                {isUploading ? "UPLOADING..." : "UPLOAD CONTACTS"}
              </Text>
            </button>
            <button
              type="button"
              onClick={onUpload}
              className="bg-primary-nestsms flex items-center justify-center rounded-r-sm border-l border-blue-500 px-3 text-white transition-colors hover:bg-blue-700"
              aria-label="More upload options"
            >
              <Icon name="lucide:chevron-down" className="h-4 w-4" />
            </button>
          </div>

          {/* Badge Instruction */}
          <div className="mt-6 inline-flex items-center gap-1 rounded-lg bg-[#F5F5F5] px-4 py-1.5">
            <Text variant="labelSmall" className="text-[#6F6F6F]">
              Start by uploading the file ↑ or drop it here
            </Text>
          </div>

          <div className="pointer-events-none absolute inset-0 flex items-end p-4 px-8">
            <Text variant="paragraphSmall" className="mt-4 text-[#9CA3AF]">
              {isDragOver ? "Drop to upload" : "or drop files here"}
            </Text>
          </div>
        </FlexColumn>
      </div>

      {/* Sample Files Selection Row (now draggable) */}
      <FlexRow className="mt-8 flex-wrap items-center justify-center gap-4 rounded-xl bg-white p-4 ring-black/5">
        {SAMPLE_CSV_FILES.map((file, idx) => (
          <button
            key={idx}
            type="button"
            onClick={onUpload}
            draggable
            onDragStart={e => handleSampleDragStart(e, file.filename)}
            className="group flex cursor-grab flex-col items-center gap-3 rounded-lg p-3 transition-colors hover:bg-blue-50 focus:outline-none active:cursor-grabbing"
            title={`Drag "${file.filename}" into the drop area or click to upload`}
          >
            <Image
              src="/images/home/csv.svg"
              alt="CSV Icon"
              width={24}
              height={24}
              className="h-auto w-auto"
            />
            <Text
              variant="paragraphMedium"
              weight="medium"
              className="text-slate-700 group-hover:text-blue-600"
            >
              {file.filename}
            </Text>
          </button>
        ))}
      </FlexRow>
    </section>
  );
};

export default React.memo(UploadContactsTab);
