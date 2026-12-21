import { Container, Text } from "@/components/common/layout";
import Navbar from "@/components/layout/header/Navbar";
import HowToUse from "./_components/HowToUse";
import RomanNepaliClient from "./_components/RomanNepaliClient";

export const metadata = {
  title: "Roman to Nepali Unicode Converter",
  description: "Type Nepali in English letters and get Nepali Unicode text as you write.",
};

export default function RomanNepaliPage() {
  return (
    <>
      <Navbar />
      <Container className="relative z-10 pt-24 pb-16 lg:pt-35!">
        <div className="mx-auto mb-6 max-w-2xl text-center md:mb-12">
          <Text as="h1" variant="heading1" weight="bold" className="mb-4 text-slate-900">
            Roman to Nepali Converter
          </Text>
          <Text
            variant="paragraphXLarge"
            weight="medium"
            className="mx-auto max-w-170 text-slate-800"
          >
            Type Nepali in English letters on the left and get Nepali Unicode on the right as you
            type.
          </Text>
        </div>
        <RomanNepaliClient />
      </Container>
      <HowToUse />
    </>
  );
}
