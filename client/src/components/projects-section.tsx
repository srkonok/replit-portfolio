import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const projects = [
  {
    title: "Beneficiary Training Management System",
    description: "Micro-service architecture-based web application for Department of Rural Development and Cooperatives built with Laravel, React.js, and modern web technologies.",
    technologies: [
      { name: "Laravel", color: "terminal-blue" },
      { name: "React.js", color: "terminal-green" },
      { name: "Bootstrap", color: "terminal-purple" },
      { name: "Payment Gateway", color: "terminal-amber" }
    ],
    liveUrl: "https://btm.rdcd.gov.bd/",
    icon: "fas fa-graduation-cap",
    gradient: "from-terminal-blue to-terminal-green",
    subtitle: "RDCD Training Portal"
  },
  {
    title: "HR Connect - HRMS",
    description: "Comprehensive Human Resource Management System with employee management, attendance tracking, biometric integration, and payroll processing.",
    technologies: [
      { name: "NestJS", color: "terminal-green" },
      { name: "PostgreSQL", color: "terminal-blue" },
      { name: "Biometric", color: "terminal-purple" },
      { name: "Payroll", color: "terminal-amber" }
    ],
    liveUrl: "https://hrms-demo.divergenttechbd.com/login",
    icon: "fas fa-users",
    gradient: "from-terminal-purple to-terminal-blue",
    subtitle: "HR Management"
  },
  {
    title: "Mess Monitor",
    description: "Flutter mobile application with cloud-based backend for tracking mess expenses, managing daily meals, grocery costs, and member contributions with 100% accurate calculations.",
    technologies: [
      { name: "Flutter", color: "terminal-blue" },
      { name: "Cloud Backend", color: "terminal-green" },
      { name: "Mobile", color: "terminal-purple" },
      { name: "Finance", color: "terminal-amber" }
    ],
    liveUrl: "#",
    icon: "fas fa-mobile-alt",
    gradient: "from-terminal-green to-terminal-amber",
    subtitle: "Mess Monitor"
  }
];

export default function ProjectsSection() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section id="projects" className="py-20" ref={ref}>
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 font-mono">
          <span className="text-terminal-green">$</span> git log --oneline projects/
        </h2>
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className={`project-card rounded-lg overflow-hidden ${isVisible ? 'animate-scale-in' : ''} neon-border magnetic-hover holographic-effect`}
              style={{ animationDelay: `${index * 0.2}s` }}
              data-testid={`project-${index}`}
            >
              {/* Project Image Placeholder */}
              <div className={`h-48 bg-gradient-to-r ${project.gradient} flex items-center justify-center`}>
                <div className="text-center text-white">
                  <i className={`${project.icon} text-4xl mb-2`}></i>
                  <p className="font-semibold">{project.subtitle}</p>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-2 gradient-text" data-testid={`project-title-${index}`}>
                  {project.title}
                </h3>
                <p className="text-gh-text-secondary text-sm mb-4 leading-relaxed" data-testid={`project-description-${index}`}>
                  {project.description}
                </p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className={`bg-${tech.color}/20 text-${tech.color} px-2 py-1 rounded text-xs`}
                      data-testid={`project-tech-${index}-${techIndex}`}
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
                
                {/* Actions */}
                <div className="flex space-x-2">
                  <a 
                    href={project.liveUrl}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-terminal-green to-green-600 hover:from-green-600 hover:to-terminal-green text-gh-dark px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2 transform hover:scale-105 hover:shadow-lg floating-icon"
                    data-testid={`project-demo-${index}`}
                  >
                    <i className={`${project.liveUrl === "#" ? "fab fa-google-play" : "fas fa-external-link-alt"} text-lg`}></i>
                    {project.liveUrl === "#" ? "Play Store" : "Live Demo"}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
