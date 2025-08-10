import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ExperienceSection from "@/components/experience-section";
import SkillsSection from "@/components/skills-section";
import ProjectsSection from "@/components/projects-section";
import AchievementsSection from "@/components/achievements-section";
import ContactSection from "@/components/contact-section";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <AchievementsSection />
        <ContactSection />
      </main>
      <footer className="bg-gh-surface border-t border-gh-border py-8">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <p className="font-mono text-gh-text-secondary mb-2">
              <span className="text-terminal-green">shahriar@portfolio</span>:~$ echo "Thank you for visiting!"
            </p>
            <p className="text-gh-text-secondary text-sm">
              Built with modern web technologies and DevOps practices
            </p>
            <p className="text-gh-text-secondary text-sm mt-2">
              © 2024 MD Shahriar Rahman. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
