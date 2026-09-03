import Image from "next/image";
import { TRUSTED_BRANDS } from "@/constants/trusted-brands";
import { cn } from "@/lib/utils";
import { Container, Text } from "../common/layout";

// --- Types ---
interface TrustedBrand {
  id: string;
  name: string;
  logo: string;
  className?: string;
}

export default function TrustedBrandsSection({
  title = "Trusted By Hundreds of Businesses Across Nepal",
  containerClassName = "",
  cardClassName = "",
  pillClassName = "",
  headerContainerClassName = "",
}: {
  title?: React.ReactNode;
  containerClassName?: string;
  cardClassName?: string;
  pillClassName?: string;
  headerContainerClassName?: string;
}) {
  const brands = TRUSTED_BRANDS as TrustedBrand[];

  return (
    <Container fluid={true} as="section" className="ot-12 py-6 sm:py-12 sm:pt-20">
      {/* Heading */}
      <div className={cn("mb-6 flex justify-center 2xl:mb-10", headerContainerClassName)}>
        <Text as="h2" variant="heading4" weight="medium" className="text-center text-[#404C5D]">
          {title}
        </Text>
      </div>

      {/* Carousel Viewport */}
      <div className="w-full overflow-hidden">
        {/*
          Track:
          On mobile/tablet, it's an unwrapped flex row (for sliding).
          On desktop (lg+), it wraps and centers its items statically.
        */}
        <div
          className={cn(
            "mx-auto flex flex-wrap items-center justify-evenly gap-2 pb-2 sm:gap-4 lg:justify-center",
            containerClassName,
          )}
        >
          {brands.map((brand) => (
            <div
              key={brand.id}
              className={cn("min-w-0 flex-[0_0_auto] shrink-0 rounded-full", cardClassName)}
            >
              {/* Brand Logo Pill */}
              <div
                className={cn(
                  "flex h-13 w-23 shrink-0 items-center justify-center rounded-[2rem] bg-white shadow transition-[transform,box-shadow] duration-300 ease-out sm:h-16 sm:w-40 sm:shadow-[-2px_2px_2px_#00000025] lg:w-33 2xl:w-35",
                  pillClassName,
                )}
              >
                <div className="relative flex h-full w-full items-center justify-center">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    height={60}
                    width={135}
                    className={cn("object-contain object-center px-4 lg:px-6", brand.className)}
                    sizes="(max-width: 640px) 144px, 150px"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}
