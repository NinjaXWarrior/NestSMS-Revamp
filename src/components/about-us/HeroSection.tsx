import Link from "next/link";
import { Container, FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import { ABOUT_HERO } from "@/constants/about-us";
import PhotoStack from "./PhotoStack";

export default function HeroSection() {
  const { title, description, primaryCta, secondaryCta } = ABOUT_HERO;
  return (
    <section className="relative z-50 overflow-hidden pt-24 pb-14 md:pt-32 lg:m-2 lg:min-h-screen">
      <Container padding="default" className="relative z-20">
        <FlexColumn className="items-center gap-4 text-center">
          <Text
            as="h1"
            variant="displaySmall"
            weight="semibold"
            className="max-w-lg text-slate-900 md:max-w-xl"
          >
            {title}
          </Text>

          <Text variant="paragraphLarge" weight="semibold" className="max-w-2xl text-balance">
            {description}
          </Text>
          <FlexRow className="mt-4 flex-wrap justify-center gap-3">
            <Link href={primaryCta.href} passHref>
              <Button size="lg" href={primaryCta.href}>
                {primaryCta.label}
              </Button>
            </Link>
            <Link href={secondaryCta.href} passHref>
              <Button variant="outline" size="lg" href={secondaryCta.href} className="">
                {secondaryCta.label}
              </Button>
            </Link>
          </FlexRow>
        </FlexColumn>

        <div className="mx-auto mt-10 max-w-6xl md:mt-14 2xl:mt-20">
          <PhotoStack />
        </div>
      </Container>
    </section>
  );
}
