import Icon from "@/components/common/icon";
import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import type { ConversionResult } from "@/types/vcf-tool";

interface ConversionResultsProps {
  results: ConversionResult[];
  onDownload: (result: ConversionResult) => void;
  onDownloadAll: () => void;
  onReset: () => void;
}

/** The `name.vcf → name.csv` list shown once every file has been read. */
export default function ConversionResults({
  results,
  onDownload,
  onDownloadAll,
  onReset,
}: ConversionResultsProps) {
  const downloadable = results.filter(result => !result.error);

  return (
    <FlexColumn className="w-full gap-6">
      <Text
        as="h2"
        variant="heading4"
        weight="semibold"
        className="text-center text-slate-900"
      >
        Conversion completed
      </Text>

      <FlexColumn className="gap-3">
        {results.map(result => (
          <FlexRow
            key={result.id}
            className="flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-xl bg-slate-50 px-4 py-3"
          >
            <FlexRow className="min-w-0 flex-1 items-center gap-3">
              <Icon
                name="lucide:file-text"
                className="size-5 shrink-0 text-blue-600"
              />
              <Text
                variant="paragraphSmall"
                className="truncate text-slate-800"
              >
                {result.sourceName}
              </Text>
              <Icon
                name="lucide:arrow-right"
                className="size-4 shrink-0 text-slate-400"
              />
              <Text
                variant="paragraphSmall"
                className="truncate text-slate-800"
              >
                {result.csvName}
              </Text>
            </FlexRow>

            {result.error ? (
              <Text variant="paragraphSmall" className="text-red-700">
                {result.error}
              </Text>
            ) : (
              <FlexRow className="items-center gap-6">
                <Text variant="paragraphSmall" className="text-slate-500">
                  {result.contactCount} contacts
                </Text>
                <Text variant="paragraphSmall" className="text-blue-600">
                  Completed
                </Text>
                <button
                  type="button"
                  onClick={() => onDownload(result)}
                  className="text-sm font-medium text-blue-600 underline-offset-2 hover:underline focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
                >
                  Download
                </button>
              </FlexRow>
            )}
          </FlexRow>
        ))}
      </FlexColumn>

      <FlexColumn className="items-center gap-3">
        {downloadable.length > 0 && (
          <Button type="button" size="lg" onClick={onDownloadAll}>
            Download all files
          </Button>
        )}
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
        >
          <Icon name="lucide:message-square" className="size-4" />
          Convert another file
        </button>
      </FlexColumn>
    </FlexColumn>
  );
}
