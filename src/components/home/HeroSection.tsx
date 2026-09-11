import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { Flex, FlexColumn, Text } from "../common/layout";
import { Button } from "../ui/button";
import FloatingPathIcons from "./floating-path-icons";

export default function HeroSection() {
  return (
    <FlexColumn className="relative items-center justify-center overflow-hidden sm:min-h-[95vh] lg:m-2 lg:max-h-screen">
      <div className="absolute right-0 bottom-0 left-0 z-50 h-70 bg-linear-to-t from-white md:h-[15%] lg:p-2" />

      <div className="absolute inset-0 bg-[#D4E7FE] lg:rounded-t-lg" />

      <FlexColumn className="relative z-20 items-center justify-center gap-4 px-4 pt-24 sm:pt-35">
        <Text
          as="h1"
          variant="heading1"
          weight={"semibold"}
          className="max-w-2xl text-center min-[1550px]:text-[52px]!"
        >
          Best Bulk SMS Service Provider in Nepal
        </Text>

        <Text variant="paragraphLarge" className="max-w-2xl text-center font-medium">
          Reach thousands of customers instantly across all local networks with bulk SMS in Nepal
          using Nepal’s leading bulk SMS marketing platform.
        </Text>

        <Flex className="flex-row! gap-4" md={"true"}>
          <Link
            referrerPolicy="no-referrer"
            rel="noopener noreferrer"
            href="https://myaccount.nestsms.com/login/"
          >
            <Button size={"lg"}>Get Started</Button>
          </Link>
          <a href="#features">
            <Button variant="outline" size={"lg"} className="border-black!">
              Learn More
            </Button>
          </a>
        </Flex>

        <Flex md="1" className="items-center gap-1 text-sm sm:text-base md:gap-2">
          Excellent
          <div className="ml-1 flex items-center gap-0.5">
            {[...Array(4)].map((_, index) => (
              <Icon
                key={index}
                icon={"ant-design:star-filled"}
                className="[&_path]:fill-[#F8B805] [&_path]:stroke-[#F8B805]"
              />
            ))}
            <Icon icon={""} className="[&_path]:fill-[#F8B805] [&_path]:stroke-[#F8B805]" />
          </div>
          <span className="font-semibold">300+</span>
          <Link
            href={"https://share.google/US5tJJKR1yitb6DF8"}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="underline"> Reviews on</span>
          </Link>
          <Image
            src="/images/icons/google.svg"
            alt="Logo"
            width={100}
            height={100}
            className="size-4.5"
          />
        </Flex>
      </FlexColumn>

      <div className="min-h-[55vh] w-full border min-[1900px]:min-h-[40vh] lg:min-h-[50vh]">
        <video
          src="/video/vdo.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster="/images/home/video_placeholder.avif"
          className="absolute inset-0 top-[20%] h-full w-full rounded-lg object-cover object-top lg:top-[15%]!"
        />

        <div className="relative mt-auto flex items-end justify-center pt-6 min-[1900px]:pt-20 md:min-h-[55vh]">
          <div className="absolute top-0 right-0 bottom-0 left-0">
            <svg
              width="2000"
              height="300"
              viewBox="0 0 8101 946"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                id="hero-path-1"
                d="M0.261719 0.425781C1116.43 692.926 4299.06 1680.53 8100.26 90.9258"
                stroke="transparent"
              />
            </svg>
          </div>
          <div className="absolute top-1/2 right-0 left-0">
            <svg
              width="8101"
              height="102"
              viewBox="0 0 8101 102"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path id="hero-path-2" d="M0.0078125 0.5L8100.01 101.5" stroke="transparent" />
            </svg>
          </div>

          <div className="absolute right-0 -bottom-10 left-0">
            <svg
              width="2000"
              height="300"
              viewBox="0 0 8111 1041"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                id="hero-path-3"
                d="M0.296875 1040.27C985.63 307.433 3987.2 -762.833 8110.8 818.767"
                stroke="transparent"
              />
            </svg>
          </div>

          <FloatingPathIcons />

          <Image
            src="/images/home/nestsms.avif"
            alt="Hero Image"
            loading="eager"
            fetchPriority="high"
            width={800}
            height={800}
            className="min-w-[1900px]:max-w-200 relative z-20 mt-auto h-auto w-full max-w-120 lg:min-w-100"
          />
        </div>
      </div>
    </FlexColumn>
  );
}
