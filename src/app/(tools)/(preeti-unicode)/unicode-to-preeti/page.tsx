import { Container, Text } from "@/components/common/layout";
import Navbar from "@/components/layout/header/Navbar";
import PreetiConverter from "../_components/PreetiConverter";
import PreetiInfo from "../_components/PreetiInfo";

export const metadata = {
  title: "Unicode to Preeti Converter",
  description: "Paste Nepali Unicode text and get Preeti text instantly.",
};

export default function UnicodeToPreetiPage() {
  return (
    <>
      <Navbar />
      <Container className="relative z-10 pt-24 pb-16 lg:pt-35!">
        <div className="mx-auto mb-6 max-w-2xl text-center md:mb-12">
          <Text as="h1" variant="heading1" weight="bold" className="mb-4 text-slate-900">
            Unicode to Preeti Converter
          </Text>
          <Text
            variant="paragraphXLarge"
            weight="medium"
            className="mx-auto max-w-170 text-slate-800"
          >
            Paste Nepali Unicode text and get Preeti text instantly.
          </Text>
        </div>
        <PreetiConverter mode="toPreeti" />
        <PreetiInfo mode="toPreeti" />
      </Container>
    </>
  );
}
