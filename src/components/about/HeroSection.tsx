import {
  Container,
  FlexColumn,
  FlexRow,
  Text,
} from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import { ABOUT_HERO } from "@/constants/about";
import PhotoStack from "./PhotoStack";

export default function HeroSection() {
  const { title, description, primaryCta, secondaryCta } = ABOUT_HERO;

  return (
    // The sky runs full-bleed behind the fixed navbar and fades into the page
    // background, so the hero and the section under it share one seam.
    // ponytail: a CSS gradient, not an image — the cloud plate the contact
    // hero reaches for (`/images/shared/clouds-bg.png`) isn't in `public/`.
    // Drop that file in and swap this gradient for a background-image layer.
    <section className="overflow-hidden bg-linear-to-b from-[#c6dbf5] via-[#dfeafb] to-white pt-28 pb-14 md:pt-36">
      <Container padding="default">
        <FlexColumn className="items-center text-center" gap={5}>
          <Text
            as="h1"
            variant="displaySmall"
            weight="bold"
            className="max-w-lg text-slate-900 md:max-w-xl"
          >
            {title}
          </Text>
          <Text
            variant="paragraphMedium"
            className="max-w-xl text-balance text-slate-700"
          >
            {description}
          </Text>
          <FlexRow className="flex-wrap justify-center" gap={3}>
            <Button size="md" href={primaryCta.href}>
              {primaryCta.label}
            </Button>
            <Button
              variant="outline"
              size="md"
              href={secondaryCta.href}
              className="bg-white"
            >
              {secondaryCta.label}
            </Button>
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
