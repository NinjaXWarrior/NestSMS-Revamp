import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/header/Navbar";
import { CLOUD_BG_URL } from "@/constants/global";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preload" href={CLOUD_BG_URL} as="image" />
      <Navbar />
      {children}

      <Footer />
    </>
  );
}
