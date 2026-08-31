import Image from "next/image";
import { StarHalf } from "lucide-react";
import Icon from "../common/icon";
import { Flex, FlexColumn, Text } from "../common/layout";
import { Button } from "../ui/button";

export default function HeroSection() {
  return (
    <FlexColumn className="relative min-h-[95vh] items-center justify-center overflow-hidden lg:max-h-screen">
      <div className="absolute inset-0 bg-[#D4E7FE]" />

      <FlexColumn className="relative z-20 items-center justify-center gap-4 pt-35">
        <Text as="h1" variant="heading1" className="max-w-2xl text-center xl:text-[52px]!">
          Best Bulk SMS Service Provider in Nepal
        </Text>

        <Text variant="paragraphLarge" className="max-w-2xl text-center font-medium">
          Reach thousands of customers instantly across all local networks with bulk SMS in Nepal
          using Nepal’s leading bulk SMS marketing platform.
        </Text>

        <Flex className="" gap={4} md={"true"}>
          <Button size={"lg"}>Get Started</Button>
          <Button variant="outline" size={"lg"} className="border-black!">
            Learn More
          </Button>
        </Flex>

        <Flex md="1" className="items-center">
          Excellent
          <div className="ml-1 flex items-center gap-0.5">
            {[...Array(4)].map((_, index) => (
              <Icon
                key={index}
                name="lucide:star"
                className="fill-[#F8B805] stroke-0 outline-none!"
              />
            ))}
            <StarHalf className="fill-[#F8B805] stroke-0 outline-none!" />
          </div>
          <span className="font-semibold">300+</span>
          <span className="underline"> Reviews on</span>
          <Image
            src="/images/icons/google.svg"
            alt="Logo"
            width={100}
            height={100}
            className="size-4.5"
          />
        </Flex>
      </FlexColumn>

      <div className="min-h-[60vh] w-full">
        <video
          src="/video/vdo.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 top-[15%]! h-full w-full rounded-lg object-cover object-top"
        />

        <div className="flex items-end justify-center lg:mt-15 2xl:mt-20">
          <Image
            src="/images/home/nestsms.avif"
            alt="Hero Image"
            width={800}
            height={800}
            className="relative z-10 h-auto w-full max-w-120 2xl:max-w-150"
          />
        </div>
      </div>
    </FlexColumn>
  );
}
