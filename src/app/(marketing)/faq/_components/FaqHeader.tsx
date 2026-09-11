import Icon from "@/components/common/icon";
import { FlexColumn, Text } from "@/components/common/layout";

const FaqHeader = () => {
  return (
    <div>
      <FlexColumn className="gap-1">
        <Text variant="labelMedium" className="mt-3 text-slate-500">
          All Collections &nbsp;›&nbsp; FAQ
        </Text>
        <div className="mt-4 hidden size-[56px] items-center justify-center rounded-md bg-blue-50 lg:flex">
          <Icon name="lucide:help-circle" className="text-primary size-8" />
        </div>
        <Text
          as="h1"
          variant="displaySmall"
          weight="semibold"
          className="mt-4 text-slate-900 lg:mt-2"
        >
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
