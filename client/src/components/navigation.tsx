import { useState, useEffect } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { Link, useLocation } from "wouter";

const navigationItems = [
  { href: "#home", label: "~/home", type: "scroll" },
  { href: "#experience", label: "./experience", type: "scroll" },
  { href: "#skills", label: "./skills", type: "scroll" },
  { href: "#projects", label: "./projects", type: "scroll" },
  { href: "#achievements", label: "./achievements", type: "scroll" },
  { href: "#contact", label: "./contact", type: "scroll" },
  { href: "/blog", label: "./blog", type: "route" },
];

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-gh-border/50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="font-mono text-terminal-green font-semibold gradient-text animate-glow" data-testid="nav-logo">
            <span className="text-gh-text">$</span> shahriar-rahman
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navigationItems.map((item) => (
              item.type === "route" ? (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-terminal-green transition-all duration-300 transform hover:scale-110 hover:glow-green px-2 py-1 rounded"
                  data-testid={`nav-link-${item.label.replace(/[~./]/g, '')}`}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="hover:text-terminal-green transition-all duration-300 transform hover:scale-110 hover:glow-green px-2 py-1 rounded"
                  data-testid={`nav-link-${item.label.replace(/[~./]/g, '')}`}
                >
                  {item.label}
                </a>
              )
            ))}
          </div>
          
          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gh-text hover:text-terminal-green transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gh-border pt-4">
            <div className="flex flex-col space-y-3">
              {navigationItems.map((item) => (
                item.type === "route" ? (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-terminal-green transition-colors font-mono"
                    data-testid={`mobile-nav-link-${item.label.replace(/[~./]/g, '')}`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="hover:text-terminal-green transition-colors font-mono"
                    data-testid={`mobile-nav-link-${item.label.replace(/[~./]/g, '')}`}
                  >
                    {item.label}
                  </a>
                )
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
