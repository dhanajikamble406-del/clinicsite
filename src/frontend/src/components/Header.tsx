import { Button } from "@/components/ui/button";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled
          ? "bg-card/95 backdrop-blur-md shadow-sm border-b border-border/60"
          : "bg-card border-b border-border/40"
      }`}
      data-ocid="header"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo / Clinic Name */}
          <button
            type="button"
            onClick={() => handleNavClick("#home")}
            className="flex items-center gap-2.5 flex-shrink-0 group"
            data-ocid="header.logo_link"
            aria-label="MediCare Clinic — back to top"
          >
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-sm group-hover:opacity-90 transition-smooth">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M10 3v14M3 10h14"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-base font-bold font-display text-primary tracking-tight">
                MediCare
              </span>
              <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest -mt-0.5">
                Clinic
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-primary/5 rounded-md transition-smooth"
                data-ocid={`header.nav_${link.label.toLowerCase()}_link`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+15559876543"
              className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-smooth"
              data-ocid="header.call_link"
            >
              <Phone size={14} />
              <span>+1 555 987 6543</span>
            </a>
            <Button
              size="sm"
              className="btn-primary text-sm px-5"
              onClick={() => {
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              data-ocid="header.book_appointment_button"
            >
              Book Appointment
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-md text-foreground hover:bg-muted transition-smooth"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            data-ocid="header.hamburger_toggle"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {menuOpen && (
        <div
          id="mobile-nav"
          className="md:hidden fixed inset-0 top-16 bg-card/98 backdrop-blur-sm z-40 flex flex-col px-6 pt-8 pb-10 gap-2 border-t border-border/50"
          aria-label="Mobile navigation"
          data-ocid="header.mobile_nav"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="text-lg font-semibold font-display text-foreground hover:text-primary py-3 border-b border-border/30 transition-smooth"
              data-ocid={`header.mobile_nav_${link.label.toLowerCase()}_link`}
            >
              {link.label}
            </a>
          ))}
          <div className="mt-6 flex flex-col gap-3">
            <a
              href="tel:+15559876543"
              className="flex items-center gap-2 text-base font-medium text-muted-foreground hover:text-primary transition-smooth"
              data-ocid="header.mobile_call_link"
            >
              <Phone size={16} />
              +1 555 987 6543
            </a>
            <Button
              className="btn-primary w-full text-base mt-2"
              onClick={() => {
                setMenuOpen(false);
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              data-ocid="header.mobile_book_appointment_button"
            >
              Book Appointment
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
