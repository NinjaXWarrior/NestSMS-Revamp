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
}: {
  title?: React.ReactNode;
  containerClassName?: string;
}) {
  const brands = TRUSTED_BRANDS as TrustedBrand[];

  return (
    <Container fluid={true} as="section" className="py-12 pt-20">
      {/* Heading */}
      <div className="mb-6 flex justify-center 2xl:mb-10">
        <Text as="h2" variant="heading4" weight="semibold" className="text-center text-[#404C5D]">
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
            "mx-auto flex flex-wrap items-center gap-4 pb-2 lg:justify-center",
            containerClassName,
          )}
        >
          {brands.map((brand) => (
            <div key={brand.id} className="min-w-0 flex-[0_0_auto] shrink-0 pb-1">
              {/* Brand Logo Pill */}
              <div className="flex h-14 w-25 shrink-0 items-center justify-center rounded-[2rem] bg-white px-2 shadow-[0_4px_10px_0_#1018281a] transition-[transform,box-shadow] duration-300 ease-out sm:h-16 sm:w-40 lg:w-33 2xl:w-35 2xl:px-8">
                <div className="relative h-full w-full">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    fill
                    className={cn("object-contain", brand.className)}
                    sizes="(max-width: 640px) 144px, 160px"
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
