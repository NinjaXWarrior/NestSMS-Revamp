import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/header/Navbar";
import FaqSection from "@/components/reusable/FAQSection";
import { GENERAL_FAQS } from "@/constants/faq-content";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      {children}
      <FaqSection faqs={GENERAL_FAQS} />
      <Footer />
    </>
  );
}
