import React from "react";
import { Mail } from "lucide-react";

const SPOTIFY_LOGO = "/images/spotifylogo.png";

const INSTAGRAM_LOGO = "/images/instagramlogo.jpg";

const STRAVA_LOGO = "/images/strava.jpg";

const LOGO_IMG = "/images/logo.png";

const footerLinks = [
  { label: "Etkinlikler", href: "#events" },
  { label: "Hakkımızda", href: "/about" },
  { label: "Aktiviteler", href: "#activities" },
  { label: "Galeri", href: "#gallery" },
  { label: "SSS", href: "#faq" },
  { label: "İletişim", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-peak text-glacier">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <img src={LOGO_IMG} alt="KAÇKAR PEAK" className="h-20 w-auto mb-4" />
            <p className="text-glacier/60 text-sm leading-relaxed max-w-xs">
              Sporun doğayla, doğanın insanla buluştuğu topluluk. Hareket etmek, sınırlarımızı keşfetmek ve bunu birlikte yapmak.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm tracking-wider uppercase mb-4 text-glacier/80">
              Keşfet
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-glacier/60 hover:text-alpine transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
              </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm tracking-wider uppercase mb-4 text-glacier/80">
              Bağlan
            </h4>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/kackarpeak/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-glacier/10 flex items-center justify-center hover:bg-alpine transition-colors overflow-hidden"
              >
                <img src={INSTAGRAM_LOGO} alt="Instagram" className="w-full h-full object-cover" />
              </a>
              <a
                href="https://open.spotify.com/playlist/4OJ2cyy52lNkf6xWlMeT6j?si=uP9FCPCjRhKttRp7TNBAvQ&utm_source=copy-link&pi=CSeMMjowTnadz"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Spotify"
                className="w-10 h-10 rounded-full bg-glacier/10 flex items-center justify-center hover:bg-alpine transition-colors overflow-hidden"
              >
                <img src={SPOTIFY_LOGO} alt="Spotify" className="w-full h-full object-cover" />
              </a>
              <a
                href="https://strava.app.link/1SpiZ6ZgW6b"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Strava"
                className="w-10 h-10 rounded-full bg-glacier/10 flex items-center justify-center hover:bg-alpine transition-colors overflow-hidden"
              >
                <img src={STRAVA_LOGO} alt="Strava" className="w-full h-full object-cover" />
              </a>
              <a
                href="mailto:info@kackarpeak.com"
                aria-label="E-posta"
                className="w-10 h-10 rounded-full bg-glacier/10 flex items-center justify-center hover:bg-alpine transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <p className="text-glacier/50 text-xs mt-4 font-mono">
              @kackarpeak
            </p>
          </div>
        </div>

        <div className="border-t border-glacier/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-glacier/40 text-xs font-mono">
            © 2026 KACKAR PEAK · Tüm hakları saklıdır
          </p>
          <p className="text-glacier/40 text-xs font-mono">
            Doğada başlayan yeni bir yolculuk
          </p>
        </div>
      </div>
    </footer>
  );
}