"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import JSZip from "jszip";
import Icon from "@/components/common/icon";
import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";
import { vcfToCsv } from "@/lib/vcf/parse";
import type { ConversionResult } from "@/types/vcf-tool";
import ConversionResults from "./ConversionResults";

/** Address books are text; anything this large is not a contact file. */
const MAX_FILE_BYTES = 5 * 1024 * 1024;

/** Reads one file into a result row, rejecting what is not a vCard. */
async function convertFile(file: File): Promise<ConversionResult> {
  const base = {
    id: `${file.name}-${file.lastModified}-${file.size}`,
    sourceName: file.name,
    csvName: file.name.replace(/\.vcf$/i, "") + ".csv",
    csv: "",
    contactCount: 0,
  };

  if (!file.name.toLowerCase().endsWith(".vcf")) {
    return { ...base, error: "Not a .vcf file" };
  }
  if (file.size > MAX_FILE_BYTES) {
    return { ...base, error: "File is larger than 5 MB" };
  }

  const { csv, contactCount } = vcfToCsv(await file.text());
  if (contactCount === 0) {
    return { ...base, error: "No contacts with a phone number found" };
  }

  return { ...base, csv, contactCount };
}

/** Hands the browser a CSV to save, then releases the object URL. */
function downloadCsv({ csv, csvName }: ConversionResult) {
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = csvName;
  anchor.click();
  URL.revokeObjectURL(url);
}

// ... inside VcfToCsvClient ...
export default function VcfToCsvClient() {
  const [results, setResults] = useState<ConversionResult[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsConverting(true);
    try {
      setResults(await Promise.all(Array.from(files).map(convertFile)));
    } finally {
      setIsConverting(false);
    }
  };

  const reset = () => {
    setResults([]);
    // Without this the same file picked twice fires no change event.
    if (inputRef.current) inputRef.current.value = "";
  };

  const downloadAllAsZip = async () => {
    const downloadable = results.filter((result) => !result.error);
    if (downloadable.length === 0) return;

    const zip = new JSZip();
    downloadable.forEach((result) => {
      zip.file(result.csvName, result.csv);
    });

    const content = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(content);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "converted_contacts.zip";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <FlexColumn className="gap-3">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          void handleFiles(event.dataTransfer.files);
        }}
        className={cn(
          "relative rounded-2xl border-2 border-dashed bg-white px-6 py-6 transition-colors sm:py-12",
          isDragging ? "border-primary bg-blue-50/60" : "border-slate-300",
        )}
      >
        {results.length > 0 ? (
          <ConversionResults
            results={results}
            onDownload={downloadCsv}
            onDownloadAll={downloadAllAsZip}
            onReset={reset}
          />
        ) : (
          <FlexColumn className="items-center gap-6">
            <FlexRow className="mb-6 flex items-center justify-center">
              <Image
                src="/images/home/files.svg"
                alt="Upload Icon"
                width={96}
                height={60}
                className="h-auto w-auto"
              />
            </FlexRow>

            <input
              ref={inputRef}
              type="file"
              accept=".vcf,text/vcard"
              multiple
              className="sr-only"
              onChange={(event) => void handleFiles(event.target.files)}
            />
            <div className="inline-flex rounded-lg">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                disabled={isConverting}
                className="bg-primary-nestsms bg-primary flex items-center gap-2 rounded-l-sm px-6 py-4 text-white transition-colors focus:outline-none"
              >
                <Icon name="lucide:upload" className="h-4 w-4" />
                <Text variant="labelMedium" weight="semibold" className="text-white">
                  {isConverting ? "UPLOADING..." : "UPLOAD CONTACTS"}
                </Text>
              </button>
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="bg-primary-nestsms bg-primary flex items-center justify-center rounded-r-sm border-l border-gray-200/30 px-3 text-white transition-colors"
                aria-label="More upload options"
              >
                <Icon name="lucide:chevron-down" className="h-4 w-4" />
              </button>
            </div>

            <Text
              variant="paragraphSmall"
              className="rounded-full bg-slate-100 px-4 py-1.5 text-slate-500"
            >
              Start by uploading the file ↑
            </Text>
            <Text variant="paragraphSmall" className="text-slate-400">
              or drop files here
            </Text>
          </FlexColumn>
        )}
      </div>

      <Text variant="paragraphSmall" className="text-center text-slate-500">
        Your files are converted in your browser and never uploaded. By using this tool you agree to
        our{""}
        <Link href="/terms" className="underline underline-offset-2">
          Terms of Service
        </Link>
        {""}
        and{""}
        <Link href="/privacy" className="underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </Text>
    </FlexColumn>
  );
}
