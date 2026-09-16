import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/header/Navbar";
import FaqSection from "@/components/reusable/FAQSection";
import { GENERAL_FAQS } from "@/constants/faq-content";
import TopGradient from "../(marketing)/faq/_components/TopGradient";

/**
 * Shared chrome for every tool page. Lives on the route group so a new tool is
 * a single `page.tsx` — it does not re-declare the navbar, FAQ, and footer.
 */
export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopGradient />
      <Navbar />
      <div className="relative z-50">{children}</div>
      <FaqSection faqs={GENERAL_FAQS} />
      <Footer />
    </>
  );
}
