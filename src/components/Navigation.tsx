import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Menu, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const Navigation = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Escape closes the mobile menu and returns focus to the toggle
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isMobileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Case Studies", path: "/case-studies" },
    { name: "Contact", path: "/contact" },
  ];
  const currentFor = (path: string) =>
    location.pathname === path ? "page" : path === "/case-studies" && location.pathname.startsWith(`${path}/`) ? "location" : undefined;

  return (
    <nav aria-label="Main navigation" className="fixed inset-x-0 top-0 z-50 h-[var(--header-h)] border-b bg-ink text-cream">
      <div className="flex h-full flex-col justify-center pl-4 pr-[4.5rem] sm:pl-8 sm:pr-56">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex min-h-11 min-w-11 items-center gap-2 hover:underline">
            <div className="text-3xl font-black tracking-tight">
              <span className="text-foreground">S</span>
              <span className="text-foreground">B</span>
              <span className="text-foreground text-4xl leading-none">•</span>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden items-center gap-5 lg:flex">
            <ul className="flex gap-5">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    aria-current={currentFor(link.path)}
                    className={cn(
                      "inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium underline-offset-8 hover:underline motion-safe:transition-colors",
                      currentFor(link.path)
                        ? "text-cream underline decoration-primary decoration-2"
                        : "text-muted-foreground"
                    )}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 [&>a]:inline-flex [&>a]:min-h-11 [&>a]:min-w-11 [&>a]:items-center [&>a]:justify-center">
              <a
                href="mailto:info@sandrahbosire.com"
                className="icon-control"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/sandrahbosire"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-control"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <Button asChild size="sm">
                <Link to="/contact">Let's Collaborate</Link>
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={menuButtonRef}
            type="button"
            className="icon-control lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile Navigation */}
          <div id="mobile-menu" hidden={!isMobileMenuOpen} className="absolute inset-x-0 top-[var(--header-h)] max-h-[calc(100dvh-var(--header-h))] overflow-y-auto border-b bg-ink px-4 pb-4 pt-2 sm:px-8 lg:hidden">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    aria-current={currentFor(link.path)}
                    className={cn(
                      "flex min-h-11 items-center px-2 text-base font-medium underline-offset-8 hover:underline motion-safe:transition-colors",
                      currentFor(link.path)
                        ? "text-cream underline decoration-primary decoration-2"
                        : "text-muted-foreground"
                    )}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-2 flex items-center gap-2 border-t pt-2 [&>a]:inline-flex [&>a]:min-h-11 [&>a]:min-w-11 [&>a]:items-center [&>a]:justify-center">
              <a
                href="mailto:info@sandrahbosire.com"
                className="icon-control"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/sandrahbosire"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-control"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <Button asChild size="sm" className="ml-auto">
                <Link to="/contact">Let's Collaborate</Link>
              </Button>
            </div>
          </div>
      </div>
    </nav>
  );
};

export default Navigation;
