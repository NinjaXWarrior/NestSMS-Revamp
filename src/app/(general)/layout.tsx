import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/header/Navbar";
import FaqSection from "@/components/reusable/FAQSection";
import { GENERAL_FAQS } from "@/constants/faq-content";
import { CLOUD_BG_URL } from "@/constants/global";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preload" href={CLOUD_BG_URL} as="image" />
      <Navbar />
      {children}
      <FaqSection faqs={GENERAL_FAQS} />
      <Footer />
    </>
  );
}
