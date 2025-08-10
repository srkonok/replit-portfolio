import { useState } from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import TerminalWindow from "./terminal-window";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: "fas fa-envelope",
    title: "Email",
    value: "srkonok20@gmail.com",
    href: "mailto:srkonok20@gmail.com",
    color: "terminal-green"
  },
  {
    icon: "fas fa-phone", 
    title: "Phone",
    value: "+8801521413705",
    href: "tel:+8801521413705",
    color: "terminal-blue"
  },
  {
    icon: "fas fa-map-marker-alt",
    title: "Location", 
    value: "Nikunja-2, Dhaka-1229, Bangladesh",
    href: null,
    color: "terminal-purple"
  }
];

const socialLinks = [
  {
    icon: "fab fa-linkedin",
    href: "https://linkedin.com/in/shah-konok",
    color: "terminal-blue"
  },
  {
    icon: "fab fa-github", 
    href: "https://github.com/srkonok",
    color: "gh-text"
  }
];

export default function ContactSection() {
  const { ref, isVisible } = useIntersectionObserver();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Send form data to backend
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        toast({
          title: "Message Sent!",
          description: "Thank you for your message. I'll get back to you soon.",
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to send message. Please try again.",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Contact form error:', error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-20" ref={ref}>
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 font-mono">
          <span className="text-terminal-green">$</span> ./contact.sh --init
        </h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div className={`${isVisible ? 'animate-slide-in-left' : ''}`}>
              <TerminalWindow title="contact_info.json">
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className={`w-10 h-10 bg-${info.color}/20 rounded-full flex items-center justify-center`}>
                        <i className={`${info.icon} text-${info.color}`}></i>
                      </div>
                      <div>
                        <h3 className="font-medium text-gh-text" data-testid={`contact-${info.title.toLowerCase()}-title`}>
                          {info.title}
                        </h3>
                        {info.href ? (
                          <a 
                            href={info.href}
                            className={`text-${info.color} hover:underline`}
                            data-testid={`contact-${info.title.toLowerCase()}-link`}
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-gh-text-secondary" data-testid={`contact-${info.title.toLowerCase()}-text`}>
                            {info.value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  <div className="pt-4 border-t border-gh-border">
                    <h3 className="font-medium text-gh-text mb-3">Connect with me</h3>
                    <div className="flex gap-4">
                      {socialLinks.map((social, index) => (
                        <a
                          key={index}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`w-10 h-10 bg-${social.color}/20 hover:bg-${social.color}/30 rounded-full flex items-center justify-center transition-colors`}
                          data-testid={`social-link-${index}`}
                        >
                          <i className={`${social.icon} text-${social.color}`}></i>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </TerminalWindow>
            </div>

            {/* Contact Form */}
            <div className={`${isVisible ? 'animate-slide-in-right' : ''}`} style={{ animationDelay: '0.2s' }}>
              <TerminalWindow title="send_message.php">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-gh-text font-medium mb-2">
                      <span className="text-terminal-green">$</span> name
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      className="w-full bg-gh-surface border-gh-border text-gh-text focus:border-terminal-green"
                      data-testid="contact-name-input"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gh-text font-medium mb-2">
                      <span className="text-terminal-green">$</span> email
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@example.com"
                      className="w-full bg-gh-surface border-gh-border text-gh-text focus:border-terminal-green"
                      data-testid="contact-email-input"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gh-text font-medium mb-2">
                      <span className="text-terminal-green">$</span> message
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      placeholder="Type your message here..."
                      className="w-full bg-gh-surface border-gh-border text-gh-text focus:border-terminal-green resize-none"
                      data-testid="contact-message-textarea"
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-terminal-green hover:bg-green-600 text-gh-dark font-semibold py-3 px-6 transition-all duration-300 flex items-center justify-center gap-2"
                    data-testid="contact-submit-button"
                  >
                    {isSubmitting ? (
                      <>
                        <i className="fas fa-spinner animate-spin"></i>
                        Sending...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-paper-plane"></i>
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </TerminalWindow>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
