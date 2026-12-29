import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: Linkedin, href: "https://www.linkedin.com/in/sandrahbosire", label: "LinkedIn" },
    { icon: Github, href: "https://github.com/sandrahbosire", label: "GitHub" },
    { icon: Mail, href: "mailto:info@sandrahbosire.com", label: "Email" },
  ];

  return (
    <footer className="section-space relative border-t bg-ink text-cream">
      <div className="container mx-auto px-5 sm:px-6 relative z-10">
        <div className="flex flex-col items-center gap-6">
          <div className="flex gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-control"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
