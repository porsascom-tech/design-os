import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface HeaderProps {
  onContactClick: () => void;
}

export default function Header({ onContactClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const navItems = [
    { label: "TOP", id: "hero" },
    { label: "ABOUT", id: "about" },
    { label: "SERVICE", id: "services" },
    { label: "PROCESS", id: "process" },
    { label: "CASE", id: "case" },
    { label: "NOTE", id: "manifesto" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full flex justify-between items-center px-6 md:px-12 py-4 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0F0F11]/90 backdrop-blur-md border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            : "bg-[#0F0F11]/40 backdrop-blur-sm border-b border-white/5"
        }`}
      >
        <div 
          className="flex items-center cursor-pointer select-none"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          {/* Glowing Status Dot from Artistic Flair theme */}
          <div className="w-2.5 h-2.5 bg-primary rounded-full shadow-[0_0_10px_#FF3E00] mr-3 animate-pulse"></div>
          <div className="flex flex-col">
            <span className="font-headline-md text-2xl font-bold text-white tracking-tight">
              PORSAS design
            </span>
            <span className="font-label-sm text-[9px] tracking-[0.25em] text-on-surface-variant -mt-1 uppercase">
              Design OS
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="font-label-sm text-xs font-semibold text-on-surface-variant hover:text-white tracking-wider transition-colors duration-200 cursor-pointer pb-1 relative group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </button>
          ))}
          <button
            onClick={onContactClick}
            className="ml-4 px-6 py-2.5 bg-primary text-white font-label-sm text-xs font-bold tracking-wider hover:bg-white hover:text-black transition-all duration-300 transform active:scale-95 flex items-center gap-1 cursor-pointer rounded-full shadow-[0_0_15px_rgba(255,62,0,0.3)]"
          >
            CONTACT
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-white hover:bg-white/5 transition-colors duration-200 rounded"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[280px] bg-[#161618] border-l border-white/10 z-50 shadow-2xl p-8 flex flex-col justify-between transform transition-transform duration-300 ease-out md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="space-y-8 mt-16">
          <div className="flex items-center">
            <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_8px_#FF3E00] mr-2"></div>
            <div className="flex flex-col">
              <span className="font-headline-md text-xl font-bold text-white">PORSAS design</span>
              <span className="font-label-sm text-[9px] tracking-widest text-on-surface-variant -mt-1 uppercase">
                Design OS
              </span>
            </div>
          </div>

          <div className="flex flex-col space-y-5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-left font-body-md text-base font-medium text-on-surface-variant hover:text-white transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => {
            setIsMobileMenuOpen(false);
            onContactClick();
          }}
          className="w-full py-4 bg-primary text-white font-bold text-center tracking-wider hover:bg-white hover:text-black transition-all duration-300 flex justify-center items-center gap-2"
        >
          CONTACT <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </>
  );
}
