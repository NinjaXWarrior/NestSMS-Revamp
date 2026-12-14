import Image from "next/image";
import { SOCIAL_PROOF } from "@/constants/home";
import { Container, Text } from "../common/layout";
import StayConnected from "./StayConnected";

export default function SocialProofSection() {
  const { reliability, messages, brands } = SOCIAL_PROOF;

  return (
    <Container className="relative z-99 py-6 sm:py-12">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Card 1: Social Connections */}
        <StayConnected />

        {/* Card 2: Reliability Stats */}
        <div className="flex min-h-70 flex-col justify-between rounded-[1.5rem] bg-[#f4f5f7] p-8 lg:min-h-70">
          <div className="flex flex-col gap-2">
            <Text variant="labelLarge" weight="bold" className="text-slate-900">
              {reliability.title}
            </Text>
            <Text
              as="p"
              variant="displaySmall"
              weight="bold"
              className="tracking-tight text-slate-900"
            >
              {reliability.stat}
            </Text>
          </div>

          <div className="flex flex-col gap-5">
            {/* Avatar Stack */}
            <div className="flex -space-x-3">
              {reliability.avatars.map((avatar, i) => (
                <div
                  key={i}
                  className="relative size-12 overflow-hidden rounded-full border-2 border-white bg-gray-200"
                  style={{ position: "relative" }}
                >
                  <Image src={avatar} alt={`User ${i + 1}`} fill className="object-cover" />
                </div>
              ))}
              <div className="relative z-10 flex size-12 items-center justify-center rounded-full border-2 border-white bg-blue-100">
                <Text variant="labelSmall" weight="bold" className="text-primary">
                  {reliability.extraCount}
                </Text>
              </div>
            </div>

            <Text variant="labelLarge" weight="semibold" className="tracking-wide lg:leading-6!">
              {reliability.description}
            </Text>
          </div>
        </div>

        {/* Card 3 & 4 Stack: Messages & Brands */}
        <div className="flex flex-col gap-4">
          {/* Top: Messages Delivered */}
          <div className="flex flex-1 flex-col justify-between rounded-[1.5rem] bg-linear-to-b from-[#DCE8FB] to-[#F7F9FD] p-8">
            <div className="flex flex-col gap-2">
              <Text variant="labelLarge" weight="bold" className="text-slate-900">
                {messages.title}
              </Text>
              <Text
                as="p"
                variant="displaySmall"
                weight="bold"
                className="tracking-tight text-slate-900"
              >
                {messages.stat}
              </Text>
            </div>
            <Text
              variant="labelLarge"
              weight="semibold"
              className="mt-8 tracking-wide lg:leading-6!"
            >
              {messages.description}
            </Text>
          </div>

          {/* Bottom: Brands Associated */}
          <div className="bg-primary-gradient flex items-center justify-between rounded-[1.5rem] px-8 py-6 shadow-sm">
            <Text variant="paragraphLarge" weight="semibold" className="text-blue-100">
              {brands.title}
            </Text>
            <Text as="p" variant="heading2" weight="bold" className="tracking-tight text-white">
              {brands.stat}
            </Text>
          </div>
        </div>
      </div>
    </Container>
  );
}
