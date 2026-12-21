import Manifesto from "@/components/Manifesto";
import SelectedWorkSection from "@/components/SelectedWorkSection";
import Capabilities from "@/components/Capabilities";
import ContactFooter from "@/components/ContactFooter";
import HomeIntro from "@/components/HomeIntro";
import Experience from "@/components/Experience";
import Loader from "@/components/Loader";
import TechMarquee from "@/components/TechMarquee";

export default function Home() {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "subashcp18";
  const githubUrl = `https://github.com/${username}`;

  return (
    <div className="relative w-full">
      <Loader />

      <HomeIntro />
      <Manifesto />
      <Experience />
      <SelectedWorkSection />
      <Capabilities />
      <TechMarquee />
      <ContactFooter
        githubUrl={githubUrl}
        next={{ label: "Projects", href: "/projects" }}
      />
    </div>
  );
}
