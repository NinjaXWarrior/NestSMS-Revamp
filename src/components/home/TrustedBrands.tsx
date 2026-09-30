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
  rootClassName = "",
  SLICE = 9,
  titleClassName = "",
}: {
  title?: React.ReactNode;
  containerClassName?: string;
  cardClassName?: string;
  pillClassName?: string;
  headerContainerClassName?: string;
  slide?: number;
  rootClassName?: string;
  SLICE?: number;
  titleClassName?: string;
}) {
  const brands = TRUSTED_BRANDS as TrustedBrand[];

  return (
    <Container fluid={true} as="section" className={cn("py-6 sm:py-12 sm:pt-20", rootClassName)}>
      {/* Heading */}
      <div className={cn("mb-5 flex justify-center min-[1900px]:mb-6", headerContainerClassName)}>
        <Text
          as="h2"
          variant="heading4"
          weight="medium"
          className={cn("text-center text-[#404C5D]", titleClassName)}
        >
          {title}
        </Text>
      </div>

      {/* Carousel Viewport */}
      <div className="w-full overflow-hidden">
        <div
          className={cn(
            "mx-auto flex flex-wrap items-center justify-evenly gap-2 pb-2 sm:gap-4 lg:justify-center",
            containerClassName,
          )}
        >
          {brands.slice(0, SLICE).map((brand) => (
            <div
              key={brand.id}
              className={cn("min-w-0 flex-[0_0_auto] shrink-0 rounded-full", cardClassName)}
            >
              {/* Brand Logo Pill */}
              <div
                className={cn(
                  "flex h-13 w-23 shrink-0 items-center justify-center rounded-[2rem] bg-white shadow transition-[transform,box-shadow] duration-300 ease-out min-[1900px]:w-35 sm:h-16 sm:w-40 sm:shadow-[-1px_2px_2px_#00000025] lg:w-32",
                  pillClassName,
                )}
              >
                <div className="relative flex h-full w-full items-center justify-center">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    height={60}
                    width={135}
                    quality={50}
                    className={cn("object-contain object-center px-4 xl:px-6", brand.className)}
                    sizes="(max-width: 640px) 92px, (max-width: 1024px) 160px, 128px"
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
