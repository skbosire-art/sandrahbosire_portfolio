import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: Linkedin, href: "https://www.linkedin.com/in/sandrahbosire", label: "LinkedIn" },
    { icon: Github, href: "https://github.com/sandrahbosire", label: "GitHub" },
    { icon: Mail, href: "mailto:info@sandrahbosire.com", label: "Email" },
  ];

  return (
    <footer className="relative bg-primary text-primary-foreground pt-12 pb-24 sm:pb-12 mt-24 overflow-hidden">
      <div className="container mx-auto px-5 sm:px-6 relative z-10">
        <div className="flex flex-col items-center gap-6">
          <div className="flex gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-primary-foreground hover:bg-primary-foreground/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current transition-smooth"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          <p className="text-sm text-primary-foreground">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
