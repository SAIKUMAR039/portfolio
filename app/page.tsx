import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/sections/hero";
import { ProjectsSection } from "@/components/sections/projects";
import { TechStackSection } from "@/components/sections/tech-stack";
import { ExperienceSection } from "@/components/sections/experience";
import { EducationSection } from "@/components/sections/education";
import { InnoVentSection } from "@/components/sections/innovent-honor";
import { AchievementsSection } from "@/components/sections/achievements";
import { ContactSection } from "@/components/sections/contact";
import { Footer } from "@/components/footer";
import {
  KineticMarquee,
  ScrollProgressLine,
} from "@/components/motion/primitives";

const MARQUEE_ITEMS = [
  "Python",
  "React.js",
  "Next.js",
  "FastAPI",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "REST APIs",
  "Practical AI",
  "System Design",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#060606] text-[#F4F4F2] antialiased selection:bg-[#F4F4F2] selection:text-[#060606]">
      <ScrollProgressLine />
      <Navbar />
      <HeroSection />
      <KineticMarquee items={MARQUEE_ITEMS} outlined />
      <ProjectsSection />
      <TechStackSection />
      <ExperienceSection />
      <EducationSection />
      <InnoVentSection />
      <AchievementsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}