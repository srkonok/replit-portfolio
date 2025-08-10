import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import TerminalWindow from "./terminal-window";

const skillCategories = [
  {
    title: "Backend Development",
    icon: "fas fa-server",
    filename: "backend_stack.json",
    color: "terminal-green",
    skills: [
      { name: "NodeJS (NestJS)", level: 90 },
      { name: "PHP", level: 85 },
      { name: "Python", level: 75 }
    ]
  },
  {
    title: "Database Systems",
    icon: "fas fa-database", 
    filename: "databases.sql",
    color: "terminal-blue",
    skills: [
      { name: "PostgreSQL", level: 90 },
      { name: "MySQL", level: 85 },
      { name: "MSSQL", level: 70 }
    ]
  },
  {
    title: "Cloud & DevOps",
    icon: "fas fa-cloud",
    filename: "devops.yml", 
    color: "terminal-amber",
    skills: [
      { name: "AWS", level: 85 },
      { name: "Docker", level: 80 },
      { name: "Linux", level: 90 }
    ]
  },
  {
    title: "Frontend Development",
    icon: "fas fa-code",
    filename: "frontend.tsx",
    color: "terminal-purple", 
    skills: [
      { name: "NextJS", level: 80 },
      { name: "React.js", level: 75 }
    ]
  }
];

export default function SkillsSection() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section id="skills" className="py-20 bg-gh-surface matrix-rain" ref={ref}>
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 font-mono">
          <span className="text-terminal-green">$</span> ls -la skills/
        </h2>
        
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <div 
                key={categoryIndex}
                className={`${isVisible ? (categoryIndex % 2 === 0 ? 'animate-slide-in-left' : 'animate-slide-in-right') : ''}`}
                style={{ animationDelay: `${categoryIndex * 0.2}s` }}
              >
                <TerminalWindow title={category.filename} className="magnetic-hover holographic-effect">
                  <h3 className={`text-lg font-semibold mb-4 gradient-text flex items-center gap-2`}>
                    <i className={`${category.icon} floating-icon`}></i> {category.title}
                  </h3>
                  <div className="space-y-2">
                    {category.skills.map((skill, skillIndex) => (
                      <div 
                        key={skillIndex}
                        className="skill-badge px-3 py-2 rounded flex items-center justify-between"
                        data-testid={`skill-${categoryIndex}-${skillIndex}`}
                      >
                        <span>{skill.name}</span>
                        <div className="w-16 bg-gh-border rounded-full h-2">
                          <div 
                            className={`bg-${category.color} h-2 rounded-full transition-all duration-1000 ${isVisible ? '' : 'w-0'}`}
                            style={{ 
                              width: isVisible ? `${skill.level}%` : '0%',
                              transitionDelay: `${categoryIndex * 0.2 + skillIndex * 0.1}s`
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </TerminalWindow>
              </div>
            ))}
            
            {/* AWS Certification Badge */}
            <div 
              className={`lg:col-span-2 ${isVisible ? 'animate-fade-in-up' : ''}`}
              style={{ animationDelay: '0.8s' }}
            >
              <TerminalWindow title="aws_certification.badge">
                <div className="flex items-center justify-center">
                  <div className="bg-gradient-to-r from-terminal-blue to-terminal-purple p-6 rounded-lg glow-blue">
                    <div className="text-center" data-testid="aws-certification">
                      <i className="fab fa-aws text-4xl text-white mb-2"></i>
                      <h3 className="text-xl font-bold text-white mb-1">AWS Certified</h3>
                      <p className="text-white/80">Cloud Practitioner</p>
                    </div>
                  </div>
                </div>
              </TerminalWindow>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
