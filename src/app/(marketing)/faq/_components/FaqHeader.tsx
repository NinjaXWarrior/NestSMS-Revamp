import Image from "next/image";
import Icon from "@/components/common/icon";
import { FlexColumn, Text } from "@/components/common/layout";

export const PROFILES = [
  {
    name: "Sneha",
    image: "/images/home/sneha.png",
  },
  {
    name: "Aditya",
    image: "/images/home/aditya.png",
  },
  {
    name: "Surendra Prasad Upreti",
    image: "/images/home/surendra_prasad_upreti.png",
  },
];

const FaqHeader = () => {
  return (
    <div className="mt-1">
      <FlexColumn className="gap-1">
        <Text className="mt-3 text-sm! text-[#1A1A1A]">All Collections &nbsp;›&nbsp; FAQ</Text>
        <div className="mt-4 flex size-14 items-center justify-center rounded-md bg-blue-50">
          <Icon name="lucide:help-circle" className="text-primary size-8" />
        </div>
        <Text as="h1" variant="heading1" className="mt-4 text-slate-900 lg:mt-2">
          FAQ
        </Text>
        <Text variant="paragraphMedium" className="text-slate-500">
          Frequently Asked Questions
        </Text>

        <div className="mt-4 flex items-center gap-2">
          <div className="flex items-center -space-x-3">
            {PROFILES.map((profile, index) => (
              <Image
                key={index}
                src={profile.image}
                alt={profile.name}
                width={28}
                height={28}
                className="bg-primary size-7 rounded-full"
              ></Image>
            ))}
            <div className="text-primary flex size-7 items-center justify-center rounded-full border-2 border-white bg-[#EDF6FF] text-xs font-semibold">
              +8
            </div>
          </div>
          <div className="text-sm text-[#595959]">
            By <span className="">Nest SMS</span> & 5 others
          </div>
          <div className="size-1.5 rounded-full bg-[#595959]"></div>
          <div className="text-sm font-semibold text-[#595959]">45 articles</div>
        </div>
      </FlexColumn>
    </div>
  );
};

export default FaqHeader;
