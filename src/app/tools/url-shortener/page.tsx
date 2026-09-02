import { Container, Text } from "@/components/common/layout";
import UrlShortenerClient from "./_components/UrlShortenerClient";
import shortenerData from "./url-shortener.json";

export default function UrlShortenerPage() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#dceeff] to-white py-20 md:py-32">
      {/* Decorative subtle clouds background */}
      <div className="pointer-events-none absolute inset-0 bg-[url('/images/shared/clouds-bg.png')] bg-cover bg-top opacity-40 mix-blend-overlay" />

      <Container className="relative z-10 flex flex-col items-center">
        {/* Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <Text
            as="h1"
            variant="heading1"
            weight="bold"
            className="mb-4 tracking-tight text-slate-900"
          >
            {shortenerData.header.title}
          </Text>
          <Text
            variant="paragraphLarge"
            className="mx-auto max-w-2xl leading-relaxed text-slate-800"
          >
            {shortenerData.header.description}
          </Text>
        </div>

        {/* Client Component for Interactive Parts */}
        <UrlShortenerClient />
      </Container>
    </section>
  );
}
