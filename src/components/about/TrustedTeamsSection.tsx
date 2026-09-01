import TrustedBrandsSection from "@/components/home/TrustedBrands";
import { Container } from "../common/layout";

/**
 * The brand wall on its blue band. The envelope line-art is a full-bleed
 * decorative layer behind the card — white art on transparent, so the blue
 * shows through and the opacity alone sets how loud it reads. It repeats at a
 * fixed 520px rather than `bg-cover`, which blew the envelopes up to poster
 * size on a section this wide and short — change that one length to retune the
 * texture's density.
 *
 * ponytail: served as a CSS background rather than through `next/image` on
 * purpose — the optimizer's non-WebP fallback is JPEG, which has no alpha
 * channel and would turn this into a solid block. Same treatment the contact
 * hero gives its cloud pattern.
 */
export default function TrustedTeamsSection() {
  return (
    <section className="bg-primary-nestsms relative overflow-hidden py-8 md:py-12">
      <div
        className="pointer-events-none absolute inset-0 bg-[url('/images/shared/patterns/envelopes.webp')] bg-size-[520px_auto] bg-repeat opacity-[0.07]"
        aria-hidden="true"
      />
      <Container>
        <Container fluid={true} className="! rounded-xl bg-white">
          <TrustedBrandsSection
            title={
              <span className="font-medium">
                Already Helping <span className="text-primary">Hundreds</span> of Teams. Why Not
                Yours?
              </span>
            }
            containerClassName="lg:max-w-150 lg:grid! lg:grid-cols-3 lg:gap-8 items-center"
            cardClassName="flex justify-center items-center"
            headerContainerClassName="lg:mb-10!"
          />
        </Container>
      </Container>
    </section>
  );
}
