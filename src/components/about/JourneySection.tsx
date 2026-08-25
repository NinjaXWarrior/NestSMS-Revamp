import Image from "next/image";
import { Container, FlexColumn, Grid, Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import { JOURNEY_IMAGE, JOURNEY_MILESTONES } from "@/constants/about";

export default function JourneySection() {
  return (
    <Container as="section" padding="default" className="py-12">
      <Text
        as="h2"
        variant="heading2"
        weight="bold"
        className="mb-10 text-center text-slate-900"
      >
        Our Journey
      </Text>

      {/* Two inset slivers peek above the photo so it reads as the top sheet
          of a stack rather than a lone block. */}
      <div className="relative">
        <div
          className="absolute inset-x-12 -top-4 h-8 rounded-t-[2rem] bg-slate-200"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-6 -top-2 h-8 rounded-t-[2rem] bg-slate-100"
          aria-hidden="true"
        />
        <div className="relative aspect-16/9 w-full overflow-hidden rounded-[2rem] md:aspect-21/9">
          <Image
            src={JOURNEY_IMAGE.src}
            alt={JOURNEY_IMAGE.alt}
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
      </div>

      {/* Milestones hang off a rail that runs under the image. */}
      <ol className="mt-10 border-t border-slate-200">
        {JOURNEY_MILESTONES.map(milestone => (
          <li key={milestone.id} className="relative pt-8">
            <span
              className="bg-primary-nestsms absolute -top-1.5 left-0 size-3 rounded-full"
              aria-hidden="true"
            />
            <Grid cols={2} gap={6} className="max-md:grid-cols-1">
              <FlexColumn className="items-start" gap={4}>
                <Text
                  as="h3"
                  variant="paragraphXLarge"
                  weight="semibold"
                  className="text-slate-900"
                >
                  {milestone.period}
                </Text>
                <Button
                  variant="rounded"
                  size="md"
                  href={milestone.ctaHref}
                  icon="lucide:arrow-right"
                  iconPosition="end"
                >
                  {milestone.ctaLabel}
                </Button>
              </FlexColumn>
              <Text
                variant="paragraphSmall"
                className="leading-relaxed text-slate-600"
              >
                {milestone.description}
              </Text>
            </Grid>
          </li>
        ))}
      </ol>
    </Container>
  );
}
