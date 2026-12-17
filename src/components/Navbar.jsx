import React, { useState, useEffect, useRef, useCallback } from "react";
import { Menu, X, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const LOGO_IMG = "/images/logo.png";

const navLinks = [
{ label: "Etkinlikler", href: "#events" },
{ label: "Hakkımızda", href: "#about" },
{ label: "Aktiviteler", href: "#activities" },
{ label: "Galeri", href: "#gallery" },
{ label: "SSS", href: "#faq" },
{ label: "Trail Run", href: "/trail-run" }];


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const rafId = useRef(0);

  const onScroll = useCallback(() => {
    if (rafId.current) return;
    rafId.current = requestAnimationFrame(() => {
      rafId.current = 0;
      const scrollTop = window.scrollY;
      setScrolled((prev) => {
        const next = scrollTop > 50;
        return prev === next ? prev : next;
      });
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const next = docHeight > 0 ? Math.round(scrollTop / docHeight * 100) : 0;
      setProgress((prev) => (prev === next ? prev : next));
    });
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [onScroll]);

  const linkClass = `text-base font-medium tracking-wide transition-colors text-glacier/80 hover:text-alpine`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-peak/95 md:backdrop-blur-md shadow-lg shadow-peak/20" : "bg-transparent"}`
        }>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className={`flex items-center justify-between overflow-hidden transition-all duration-300 ${scrolled ? "h-20" : "h-24 sm:h-72"}`}>
             <a href="#top" className="flex items-center gap-2.5 group">
               <img src={LOGO_IMG} alt="KAÇKAR PEAK" className={`w-auto origin-center transition-all duration-300 ${scrolled ? "h-16 scale-100" : "h-16 sm:h-[400px] sm:scale-[1.4]"}`} />
            </a>

            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) =>
              <a key={link.href} href={link.href} className={linkClass}>
                  {link.label}
                </a>
              )}
              <a
                href="https://www.instagram.com/kackarpeak/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-glacier/80 hover:text-alpine transition-colors">
                
                
              </a>
              <a
                href="https://www.instagram.com/kackarpeak/"
                target="_blank"
                rel="noopener noreferrer">
                
                <Button className="bg-alpine hover:bg-alpine/90 text-glacier font-heading font-medium px-5 h-10 text-base">
                  Topluluğa Katıl
                </Button>
              </a>
            </nav>

            <button
              className="lg:hidden text-glacier"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menü">
              
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-glacier/10">
          <div
            className="h-full bg-alpine transition-all duration-150"
            style={{ width: `${progress}%` }} />
          
        </div>
      </header>

      {mobileOpen &&
      <div className="fixed inset-0 z-40 bg-peak lg:hidden flex flex-col items-center justify-center gap-7">
          {navLinks.map((link) =>
        <a
          key={link.href}
          href={link.href}
          onClick={() => setMobileOpen(false)}
          className="text-glacier text-2xl font-heading font-medium hover:text-alpine transition-colors">
          
              {link.label}
            </a>
        )}
          <a
          href="https://www.instagram.com/kackarpeak/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-glacier">
          
            <Instagram className="w-8 h-8" />
          </a>
          <a
          href="https://www.instagram.com/kackarpeak/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMobileOpen(false)}>
          
            <Button className="bg-alpine hover:bg-alpine/90 text-glacier font-heading font-medium px-8 py-6 text-base">
              Topluluğa Katıl
            </Button>
          </a>
        </div>
      }
    </>);

}