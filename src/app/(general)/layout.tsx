import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/header/Navbar";
import SmoothScroll from "@/components/providers/smooth-scroll";
import { CLOUD_BG_URL } from "@/constants/global";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preload" href={CLOUD_BG_URL} as="image" />
      {/* Lenis smooth scrolling on desktop for every page in this group (home, about, contact). */}
      <SmoothScroll>
        <Navbar />
        {children}
        <Footer />
      </SmoothScroll>
    </>
  );
}
