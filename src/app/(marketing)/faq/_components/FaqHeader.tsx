import { FlexColumn, Text } from "@/components/common/layout";

const FaqHeader = () => {
  return (
    <div>
      <FlexColumn className="gap-1">
        <Text variant="labelMedium" className="text-slate-500">
          All Collections &nbsp;›&nbsp; FAQ
        </Text>
        <Text as="h1" variant="displaySmall" weight="semibold" className="mt-4 text-slate-900">
          FAQ
        </Text>
        <Text variant="paragraphMedium" className="text-slate-500">
          Frequently Asked Questions
        </Text>
      </FlexColumn>
    </div>
  );
};

export default FaqHeader;
