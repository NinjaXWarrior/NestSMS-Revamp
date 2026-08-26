import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/header/Navbar";
import FaqSection from "@/components/reusable/FAQSection";
import { GENERAL_FAQS } from "@/constants/faq-content";

/**
 * Shared chrome for every tool page. Lives on the route group so a new tool is
 * a single `page.tsx` — it does not re-declare the navbar, FAQ, and footer.
 */
export default function ToolsLayout({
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
