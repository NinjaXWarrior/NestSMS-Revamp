import Image from "next/image";
import Link from "next/link";
import { Container, FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import { ABOUT_HERO } from "@/constants/about";
import { CLOUD_BG_URL } from "@/constants/global";
import PhotoStack from "./PhotoStack";

export default function HeroSection() {
  const { title, description, primaryCta, secondaryCta } = ABOUT_HERO;
  return (
    <section className="relative overflow-hidden pt-28 pb-14 md:pt-36">
      <div className="absolute inset-0">
        <div className="relative h-full w-full">
          <Image src={CLOUD_BG_URL} alt="" fill />
        </div>
      </div>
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

        {/* The collage sits narrower than the container it's in — every photo
            is sized in percentages, so this one max-width scales the whole
            arrangement without disturbing its shape. */}
        <div className="mx-auto mt-10 max-w-6xl md:mt-14">
          <PhotoStack />
        </div>
      </Container>
    </section>
  );
}
