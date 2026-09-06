import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/header/Navbar";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer invertColors={false} />
    </>
  );
}
