import { useEffect, useState } from "react";
import TerminalWindow from "./terminal-window";

const roles = [
  'MD SHAHRIAR RAHMAN',
  'AWS Cloud Engineer',
  'Full Stack Developer',
  'DevOps Enthusiast'
];

export default function HeroSection() {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const current = roles[currentIndex];
      
      if (isDeleting) {
        setCurrentText(current.substring(0, currentText.length - 1));
      } else {
        setCurrentText(current.substring(0, currentText.length + 1));
      }

      if (!isDeleting && currentText === current) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setCurrentIndex((currentIndex + 1) % roles.length);
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentIndex]);

  const downloadCV = () => {
    // Create a link to download the CV
    const link = document.createElement('a');
    link.href = '/api/download-cv'; // This would be implemented in the backend
    link.download = 'MD_Shahriar_Rahman_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-terminal-blue/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-3/4 right-1/4 w-48 h-48 bg-terminal-green/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/4 left-1/2 w-32 h-32 bg-terminal-purple/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <TerminalWindow 
          title="shahriar@portfolio:~$"
          className="max-w-4xl mx-auto animate-scale-in glass-effect holographic-effect magnetic-hover"
        >
          <div className="font-mono text-sm">
            <div className="mb-4">
              <span className="text-terminal-green">shahriar@portfolio</span>
              <span className="text-gh-text">:</span>
              <span className="text-terminal-blue">~</span>
              <span className="text-gh-text">$ whoami</span>
            </div>
            
            <div className="mb-6 text-gh-text-secondary">
              <div className="min-h-[2rem] flex items-center">
                <span data-testid="typing-text" className="gradient-text text-2xl font-bold">{currentText}</span>
                <span className="animate-pulse text-terminal-green ml-1 text-2xl">|</span>
              </div>
            </div>
            
            <div className="space-y-2 text-gh-text-secondary">
              <div>
                <span className="text-terminal-green">Role:</span> AWS Certified Cloud Practitioner & Full Stack Developer
              </div>
              <div>
                <span className="text-terminal-green">Experience:</span> 3+ years in Cloud Solutions & DevOps
              </div>
              <div>
                <span className="text-terminal-green">Location:</span> Nikunja-2, Dhaka-1229, Bangladesh
              </div>
              <div>
                <span className="text-terminal-green">Email:</span>{' '}
                <a 
                  href="mailto:srkonok20@gmail.com" 
                  className="text-terminal-blue hover:underline"
                  data-testid="hero-email"
                >
                  srkonok20@gmail.com
                </a>
              </div>
              <div>
                <span className="text-terminal-green">Phone:</span>{' '}
                <a 
                  href="tel:+8801521413705" 
                  className="text-terminal-blue hover:underline"
                  data-testid="hero-phone"
                >
                  +8801521413705
                </a>
              </div>
            </div>
            
            <div className="mt-8 flex flex-wrap gap-4 font-sans">
              <a 
                href="https://linkedin.com/in/shah-konok" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-terminal-blue hover:bg-blue-600 text-white px-6 py-3 rounded-lg text-sm transition-all duration-300 flex items-center gap-2 transform hover:scale-105 hover:shadow-lg floating-icon"
                data-testid="hero-linkedin"
              >
                <i className="fab fa-linkedin text-lg"></i> LinkedIn
              </a>
              <a 
                href="https://github.com/srkonok" 
                target="_blank" 
                rel="noopener noreferrer"
                className="glass-effect hover:bg-gh-surface-light border border-gh-border text-gh-text px-6 py-3 rounded-lg text-sm transition-all duration-300 flex items-center gap-2 transform hover:scale-105 hover:shadow-lg floating-icon"
                data-testid="hero-github"
              >
                <i className="fab fa-github text-lg"></i> GitHub
              </a>
              <button 
                onClick={downloadCV}
                className="bg-gradient-to-r from-terminal-green to-green-600 hover:from-green-600 hover:to-terminal-green text-gh-dark px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-300 flex items-center gap-2 transform hover:scale-105 hover:shadow-lg animate-pulse-slow floating-icon"
                data-testid="hero-download-cv"
              >
                <i className="fas fa-download text-lg"></i> Download CV
              </button>
            </div>
          </div>
        </TerminalWindow>
      </div>
    </section>
  );
}
