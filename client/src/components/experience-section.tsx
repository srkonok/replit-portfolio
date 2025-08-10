import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import TerminalWindow from "./terminal-window";

const experiences = [
  {
    title: "Software Engineer",
    company: "Orange Business Development Limited",
    period: "Oct 2023 – Present",
    status: "active" as const,
    description: "Working on core component - Beneficiary's Training Management within RDCD (Ministry of Local govt). The project is based on the Laravel framework. Responsible for designing and developing applications, building Solutions REST API with Modern NestJS and Postgres. Managing server and automatic deployments with CI/CD (Github Actions).",
    skills: ["Laravel", "NestJS", "PostgreSQL", "CI/CD", "GitHub Actions"]
  },
  {
    title: "Adjunct Faculty",
    company: "Ahsanullah University of Science and Technology",
    period: "Dec 2024 – Present",
    status: "active" as const,
    description: "Design the course outline for CSE4267: Cloud Computing and take responsibility for conducting classes for Sections A and B.",
    skills: ["Cloud Computing", "AWS", "Teaching"]
  }
];

const previousExperiences = [
  {
    title: "Database Administrator",
    company: "Divergent Technologies Ltd.",
    period: "Apr 2023 – Oct 2023",
    description: "Working in the VAS team, responsible for managing IVR and running promotional campaigns for Robi, while streamlining documentation workflows. Developing solutions using REST APIs, modern NestJS and Postgres."
  },
  {
    title: "Cloud Solution Developer", 
    company: "Shadhin Lab LLC",
    period: "Aug 2022 – Apr 2023",
    description: "Joined as a Back-end Solution Developer to serve cloud-native applications on AWS. Focused on emerging technologies, especially serverless technologies."
  }
];

export default function ExperienceSection() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section id="experience" className="py-20" ref={ref}>
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 font-mono">
          <span className="text-terminal-green">$</span> cat experience.log
        </h2>
        
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Current Positions */}
          {experiences.map((exp, index) => (
            <div 
              key={index}
              className={`${isVisible ? 'animate-fade-in-up' : ''}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <TerminalWindow 
                title={`${exp.title.toLowerCase().replace(/\s+/g, '_')}.sh`}
                showStatus={true}
                status={exp.status}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-terminal-blue" data-testid={`exp-title-${index}`}>
                    {exp.title}
                  </h3>
                  <span className="text-terminal-green font-mono text-sm" data-testid={`exp-period-${index}`}>
                    {exp.period}
                  </span>
                </div>
                <p className="text-terminal-amber font-semibold mb-2" data-testid={`exp-company-${index}`}>
                  {exp.company}
                </p>
                <p className="text-gh-text-secondary leading-relaxed mb-4" data-testid={`exp-description-${index}`}>
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, skillIndex) => (
                    <span 
                      key={skillIndex}
                      className="skill-badge px-3 py-1 rounded text-sm"
                      data-testid={`exp-skill-${index}-${skillIndex}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </TerminalWindow>
            </div>
          ))}

          {/* Previous Experience */}
          <div className={`${isVisible ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: '0.4s' }}>
            <TerminalWindow title="previous_experience.log">
              <div className="space-y-6">
                {previousExperiences.map((exp, index) => (
                  <div key={index} className="border-l-2 border-terminal-blue pl-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gh-text" data-testid={`prev-exp-title-${index}`}>
                        {exp.title}
                      </h3>
                      <span className="text-terminal-green font-mono text-sm" data-testid={`prev-exp-period-${index}`}>
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-terminal-amber font-medium mb-2" data-testid={`prev-exp-company-${index}`}>
                      {exp.company}
                    </p>
                    <p className="text-gh-text-secondary text-sm leading-relaxed" data-testid={`prev-exp-description-${index}`}>
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </TerminalWindow>
          </div>
        </div>
      </div>
    </section>
  );
}
