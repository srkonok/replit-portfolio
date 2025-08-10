import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import TerminalWindow from "./terminal-window";

const achievements = [
  {
    type: "hackathon_winner.trophy",
    title: "Champion",
    subtitle: "bdapps National Hackathon 2022",
    description: "Secured first place among 1000+ participating teams from different universities. Won prize money of BDT 200,000 for innovative solution development.",
    badge: "1st Place",
    prize: "BDT 200K Prize",
    icon: "fas fa-trophy",
    headerIcon: "fas fa-medal",
    glowClass: "glow-green"
  },
  {
    type: "startup_grant.aws",
    title: "Startup Grant", 
    subtitle: "AWS Startup Day Grant 2023",
    description: "Received AWS Startup Day 2023 grant worth $10,000 for MessMonitor project, recognizing innovation in cloud-based solutions.",
    badge: "AWS Grant",
    prize: "$10K Value",
    icon: "fab fa-aws",
    headerIcon: "fas fa-award",
    glowClass: "glow-blue"
  }
];

const education = [
  {
    degree: "M.Sc. Engg. in CSE (Ongoing)",
    institution: "Jahangirnagar University, Dhaka",
    period: "Jan 2025 – Present",
    borderColor: "border-terminal-green"
  },
  {
    degree: "B.Sc. Engg. in CSE",
    institution: "Bangladesh Army University of Science And Technology",
    cgpa: "CGPA 3.6/4.0",
    period: "Dec 2017 – March 2022",
    borderColor: "border-terminal-blue"
  }
];

const certifications = [
  {
    title: "Cloud Management with AWS",
    provider: "BASIS Institute of Technology",
    credential: "Certificate No: BASIS311/OID115/Cloud3/23"
  },
  {
    title: "AWS Fundamentals: Building Serverless Applications",
    provider: "Coursera",
    credential: "Credential ID: XETBNDRWCN2W"
  },
  {
    title: "Server-side Development with NodeJS",
    provider: "Coursera", 
    credential: "Credential ID: 48AMJT7TBHMT"
  }
];

export default function AchievementsSection() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section id="achievements" className="py-20 bg-gh-surface holographic-effect" ref={ref}>
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 font-mono">
          <span className="text-terminal-green">$</span> cat achievements.md
        </h2>
        
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Achievements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <div 
                key={index}
                className={`${isVisible ? (index % 2 === 0 ? 'animate-slide-in-left' : 'animate-slide-in-right') : ''}`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <TerminalWindow 
                  title={achievement.type}
                  className={`${achievement.glowClass} magnetic-hover animate-pulse-glow`}
                >
                  <div className="text-center">
                    <h3 className={`text-xl font-semibold gradient-text mb-2 flex items-center justify-center gap-2`}>
                      <i className={`${achievement.headerIcon} floating-icon`}></i> {achievement.title}
                    </h3>
                    <h4 className={`text-lg font-medium ${index === 0 ? 'text-terminal-blue' : 'text-terminal-green'} mb-2`} data-testid={`achievement-subtitle-${index}`}>
                      {achievement.subtitle}
                    </h4>
                    <p className="text-gh-text-secondary text-sm leading-relaxed mb-4" data-testid={`achievement-description-${index}`}>
                      {achievement.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className={`${index === 0 ? 'bg-terminal-green/20 text-terminal-green' : 'bg-terminal-blue/20 text-terminal-blue'} px-3 py-1 rounded font-mono text-sm`} data-testid={`achievement-badge-${index}`}>
                        {achievement.badge}
                      </span>
                      <span className={`${index === 0 ? 'text-terminal-amber' : 'text-terminal-green'} font-semibold`} data-testid={`achievement-prize-${index}`}>
                        {achievement.prize}
                      </span>
                    </div>
                  </div>
                </TerminalWindow>
              </div>
            ))}
          </div>

          {/* Education & Certifications */}
          <div className={`${isVisible ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: '0.4s' }}>
            <TerminalWindow title="education_certifications.log" className="md:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Education */}
                <div>
                  <h3 className="text-lg font-semibold text-terminal-purple mb-4 flex items-center gap-2">
                    <i className="fas fa-graduation-cap"></i> Education
                  </h3>
                  <div className="space-y-4 text-sm">
                    {education.map((edu, index) => (
                      <div key={index} className={`border-l-2 ${edu.borderColor} pl-3`}>
                        <h4 className="font-medium text-gh-text" data-testid={`education-degree-${index}`}>
                          {edu.degree}
                        </h4>
                        <p className="text-gh-text-secondary" data-testid={`education-institution-${index}`}>
                          {edu.institution}
                        </p>
                        {edu.cgpa && (
                          <p className="text-terminal-blue font-mono text-xs" data-testid={`education-cgpa-${index}`}>
                            {edu.cgpa}
                          </p>
                        )}
                        <p className="text-terminal-green font-mono text-xs" data-testid={`education-period-${index}`}>
                          {edu.period}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Certifications */}
                <div>
                  <h3 className="text-lg font-semibold text-terminal-purple mb-4 flex items-center gap-2">
                    <i className="fas fa-certificate"></i> Certifications
                  </h3>
                  <div className="space-y-3 text-sm">
                    {certifications.map((cert, index) => (
                      <div key={index} className="bg-gh-surface-light p-3 rounded">
                        <h4 className="font-medium text-terminal-blue" data-testid={`cert-title-${index}`}>
                          {cert.title}
                        </h4>
                        <p className="text-gh-text-secondary" data-testid={`cert-provider-${index}`}>
                          {cert.provider}
                        </p>
                        <p className="text-xs font-mono text-terminal-green" data-testid={`cert-credential-${index}`}>
                          {cert.credential}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TerminalWindow>
          </div>
        </div>
      </div>
    </section>
  );
}
