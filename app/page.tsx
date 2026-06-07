import HeroSection from "./hero";
import MethodSection from "./method";
import TopperSection from "./topper";
import FaqSection from "./faq";
import Footer from "./footer";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-white font-[family-name:var(--font-dm-sans)]">
      <HeroSection />
      <MethodSection />
      <TopperSection />
      <FaqSection />
      <Footer />
    </div>
  );
}
