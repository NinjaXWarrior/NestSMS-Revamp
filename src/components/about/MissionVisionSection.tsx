import Image from "next/image";
import {
  Container,
  FlexColumn,
  FlexRow,
  Grid,
  Text,
} from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import { MISSION_VISION_CARDS } from "@/constants/about";
import { cn } from "@/lib/utils";

export default function MissionVisionSection() {
  return (
    <Container as="section" padding="default" className="py-12">
      <Grid cols={2} gap={6} className="max-md:grid-cols-1">
        {MISSION_VISION_CARDS.map((card, index) => (
          <FlexColumn
            key={card.id}
            className={cn(
              "justify-between rounded-[2rem] p-8",
              card.surfaceClassName
            )}
            gap={6}
          >
            <FlexColumn gap={4}>
              <FlexRow className="items-start justify-between" gap={4}>
                <Text
                  as="h2"
                  variant="heading3"
                  weight="bold"
                  className="text-slate-900"
                >
                  {card.eyebrow}
                </Text>
                <Text
                  variant="heading3"
                  weight="bold"
                  className="text-slate-300"
                  aria-hidden="true"
                >
                  {`0${index + 1}`}
                </Text>
              </FlexRow>
              <Text
                as="h3"
                variant="paragraphXLarge"
                weight="semibold"
                className="text-slate-900"
              >
                {card.heading}
              </Text>
              <Text
                variant="paragraphSmall"
                className="leading-relaxed text-slate-600"
              >
                {card.description}
              </Text>
            </FlexColumn>

            <div className="relative aspect-16/9 w-full overflow-hidden rounded-2xl">
              <Image
                src={card.image}
                alt={card.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <Button
              variant="rounded"
              size="md"
              href={card.ctaHref}
              icon="lucide:arrow-right"
              iconPosition="end"
              className="self-start"
            >
              {card.ctaLabel}
            </Button>
          </FlexColumn>
        ))}
      </Grid>
    </Container>
  );
}
