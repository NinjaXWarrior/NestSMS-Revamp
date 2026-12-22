import { Container, Text } from "@/components/common/layout";
import Navbar from "@/components/layout/header/Navbar";
import PreetiConverter from "../_components/PreetiConverter";
import PreetiInfo from "../_components/PreetiInfo";

export const metadata = {
  title: "Preeti to Unicode Converter",
  description: "Paste Preeti text and get Nepali Unicode instantly.",
};

export default function PreetiToUnicodePage() {
  return (
    <>
      <Navbar />
      <Container className="relative z-10 pt-24 pb-16 lg:pt-35!">
        <div className="mx-auto mb-6 max-w-2xl text-center md:mb-12">
          <Text as="h1" variant="heading1" weight="bold" className="mb-4 text-slate-900">
            Preeti to Unicode Converter
          </Text>
          <Text
            variant="paragraphXLarge"
            weight="medium"
            className="mx-auto max-w-170 text-slate-800"
          >
            Paste Preeti text and get Nepali Unicode instantly.
          </Text>
        </div>
        <PreetiConverter mode="toUnicode" />
        <PreetiInfo mode="toUnicode" />
      </Container>
    </>
  );
}
