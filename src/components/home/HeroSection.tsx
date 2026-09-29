import Image from "next/image";
import Link from "next/link";
import { Flex, FlexColumn, Text } from "../common/layout";
import { Button } from "../ui/button";
import FloatingPathIcons from "./floating-path-icons";

export default function HeroSection() {
  return (
    <FlexColumn className="relative items-center justify-center overflow-hidden sm:min-h-[95vh] lg:m-2 lg:min-h-[115vh] 2xl:min-h-screen!">
      <div className="absolute right-0 bottom-0 left-0 z-99 h-40 bg-linear-to-t from-white via-white md:h-[10%] lg:p-2" />

      <div className="absolute inset-0 bg-[#d8e8ff] lg:rounded-t-lg" />

      <FlexColumn className="relative z-66 items-center justify-center gap-4 px-4 pt-24 lg:pt-34!">
        <Text
          as="h1"
          variant="heading1"
          weight={"bold"}
          className="max-w-3xl text-center lg:text-[52px]!"
        >
          Best Bulk SMS Service in Nepal
        </Text>

        <Text variant="subHeading" className="max-w-2xl text-center font-medium">
          Reach thousands of customers instantly across all local networks with bulk SMS in Nepal
          using Nepal’s leading bulk SMS marketing platform.
        </Text>

        <Flex className="mt-2 flex-row! gap-4" md={"true"}>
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
            <Image src={"/images/shared/icons/ratings.png"} alt="ratings" width={112} height={20} />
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

      <div className="absolute inset-0 top-[20%] z-55 h-full w-full rounded-lg bg-linear-to-b from-[#d8e8ff] via-transparent object-cover object-top lg:top-[15%]!"></div>

      <div className="w-full border min-[1900px]:min-h-[40vh] sm:min-h-[55vh] lg:min-h-[50vh]">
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
            src="/images/home/nn_alert.avif"
            alt="Hero Image"
            loading="eager"
            fetchPriority="high"
            width={800}
            height={800}
            className="min-w-[1900px]:max-w-600! min-w-[1900px]:min-w-300! relative z-66 mt-auto! h-auto w-full max-w-120 lg:min-w-150"
          />
        </div>
      </div>
    </FlexColumn>
  );
}
