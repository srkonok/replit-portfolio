import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ExperienceSection from "@/components/experience-section";
import SkillsSection from "@/components/skills-section";
import ProjectsSection from "@/components/projects-section";
import AchievementsSection from "@/components/achievements-section";
import ContactSection from "@/components/contact-section";
import ParticleBackground from "@/components/particle-background";

export default function Home() {
  return (
    <div className="min-h-screen relative">
      <ParticleBackground />
      <Navigation />
      <main className="relative z-10">
        <HeroSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <AchievementsSection />
        <ContactSection />
      </main>
      <footer className="glass-effect border-t border-gh-border/50 py-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-32 h-32 bg-terminal-green/20 rounded-full blur-2xl animate-float"></div>
          <div className="absolute bottom-0 right-1/4 w-24 h-24 bg-terminal-blue/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '3s' }}></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center">
            <p className="font-mono text-gh-text-secondary mb-2 gradient-text">
              <span className="text-terminal-green">shahriar@portfolio</span>:~$ echo "Thank you for visiting!"
            </p>
            <p className="text-gh-text-secondary text-sm animate-fade-in-up">
              Built with modern web technologies and DevOps practices
            </p>
            <p className="text-gh-text-secondary text-sm mt-2 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              © 2024 MD Shahriar Rahman. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
