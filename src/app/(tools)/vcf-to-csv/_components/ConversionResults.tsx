import Image from "next/image";
import Icon from "@/components/common/icon";
import { Flex, FlexColumn, FlexRow, Text } from "@/components/common/layout";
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
  const downloadable = results.filter((result) => !result.error);

  return (
    <FlexColumn className="w-full gap-6">
      <Text as="h2" variant="heading4" weight="semibold" className="text-center text-slate-900">
        Conversion completed
      </Text>

      <FlexColumn className="gap-3">
        {results.map((result) => (
          <FlexRow
            key={result.id}
            className="flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-xl bg-[#F9FAFB] px-4 py-3"
          >
            <FlexRow className="min-w-0 flex-1 items-center gap-4 truncate lg:gap-10">
              <Flex className="shrink-0 items-center gap-2">
                <Image src={"/images/icons/vcf.svg"} height={28} width={24} alt="File Icon" />
                <Text variant="paragraphSmall" className="truncate text-slate-800">
                  {result.sourceName.length > 8
                    ? result.sourceName.slice(0, 8) + "...vcf"
                    : result.sourceName}
                </Text>
              </Flex>
              <Icon name="bi:arrow-up-right" className="size-4 shrink-0 rotate-45" />

              <Flex className="shrink-0 items-center gap-2">
                <Image src={"/images/icons/csv.svg"} height={28} width={24} alt="File Icon" />
                <Text variant="paragraphSmall" className="truncate text-slate-800">
                  {result.csvName.length > 8
                    ? result.csvName.slice(0, 8) + "...csv"
                    : result.csvName}
                </Text>
              </Flex>
            </FlexRow>

            {result.error ? (
              <Text variant="paragraphSmall" className="text-red-700">
                {result.error}
              </Text>
            ) : (
              <FlexRow className="items-center gap-6">
                <Text variant="paragraphSmall" className="text-gray-500">
                  {result.contactCount} contacts
                </Text>

                {/* <Button size={"md"} className="bg-white border-none!  ring-gray-200!" variant={"outline"} type="button" onClick={() => onDownload(result)}>
                  Download
                  <Icon name="flowbite:download-outline" className="size-5" />
                </Button> */}
                <button
                  onClick={() => onDownload(result)}
                  className="font-inherit text-primary flex cursor-pointer items-center gap-2 rounded-[6px] border-0 border-[#0EA5E9] text-[17px] font-medium hover:underline"
                >
                  <span>Download</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    className="mr-2"
                  >
                    <path fill="none" d="M0 0h24v24H0z" />
                    <path
                      fill="currentColor"
                      d="M1 14.5a6.496 6.496 0 0 1 3.064-5.519
      8.001 8.001 0 0 1 15.872 0
      6.5 6.5 0 0 1-2.936 12L7 21
      c-3.356-.274-6-3.078-6-6.5zm15.848 4.487
      a4.5 4.5 0 0 0 2.03-8.309l-.807-.503
      -.12-.942a6.001 6.001 0 0 0-11.903 0
      l-.12.942-.805.503a4.5 4.5 0 0 0 2.029 8.309
      l.173.013h9.35l.173-.013zM13 12h3l-4 5-4-5h3V8h2v4z"
                    />
                  </svg>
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
          <Icon name="bytesize:reload" className="size-4 rotate-180" />
          Convert another file
        </button>
      </FlexColumn>
    </FlexColumn>
  );
}
