import Manifesto from "@/components/Manifesto";
import SelectedWorkSection from "@/components/SelectedWorkSection";
import Capabilities from "@/components/Capabilities";
import Thoughts from "@/components/Thoughts";
import ContactAndFooter from "@/components/ContactAndFooter";
import HomeIntro from "@/components/HomeIntro";
import Experience from "@/components/Experience";
import Loader from "@/components/Loader";
import TechMarquee from "@/components/TechMarquee";

export default function Home() {
  return (
    <div className="relative w-full">
      <Loader />

      <HomeIntro />
      <Manifesto />
      <Experience />
      <SelectedWorkSection />
      <Capabilities />
      <TechMarquee />
      <Thoughts />
      <ContactAndFooter />
    </div>
  );
}
