import React from "react";
import { ArrowLeft, Mail, Instagram, Music, Activity } from "lucide-react";
import TopoBg from "@/components/TopoBg";
import Footer from "@/components/Footer";

const LOGO_IMG = "/images/logo.png";

const INSTAGRAM_LOGO = "/images/instagramlogo.jpg";

const SPOTIFY_LOGO = "/images/spotifylogo.png";

const STRAVA_LOGO = "/images/strava.jpg";

const contactMethods = [
  {
    icon: Instagram,
    label: "Instagram",
    value: "@kackarpeak",
    href: "https://www.instagram.com/kackarpeak/",
    description: "Topluluğa katılmak ve etkinliklerden haberdar olmak için takip et.",
  },
  {
    icon: Music,
    label: "Spotify",
    value: "Kaçkar Peak Playlist",
    href: "https://open.spotify.com/playlist/4OJ2cyy52lNkf6xWlMeT6j",
    description: "Koşu ve yürüyüşlerde dinlediğimiz seçki.",
  },
  {
    icon: Activity,
    label: "Strava",
    value: "Kaçkar Peak Kulübü",
    href: "https://strava.app.link/1SpiZ6ZgW6b",
    description: "Aktivitelerini paylaş, birlikte motive olalım.",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-glacier text-peak">
      <header className="bg-peak text-glacier sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
          <a href="/" className="flex items-center gap-2.5">
            <img src={LOGO_IMG} alt="KAÇKAR PEAK" className="h-14 w-auto" />
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-glacier/80 hover:text-alpine transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Ana Sayfa
          </a>
        </div>
      </header>

      <section className="relative bg-peak text-glacier py-24 lg:py-32 overflow-hidden">
        <TopoBg className="absolute inset-0 w-full h-full opacity-[0.04]" color="#ffffff" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-alpine mb-6">
            <Mail className="w-7 h-7 text-glacier" />
          </div>
          <span className="font-mono text-alpine text-xs tracking-[0.3em] uppercase mb-4 block">
            İletişim
          </span>
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight text-balance mb-6">
            Bizimle iletişime geç
          </h1>
          <p className="text-glacier/70 text-lg leading-relaxed max-w-2xl mx-auto">
            Soruların, işbirlikleri veya topluluğa katılmak için buradayız. Aşağıdaki kanallardan bize ulaşabilirsin.
          </p>
        </div>
      </section>

      <section className="bg-mist py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 gap-6">
            {contactMethods.map((method) => {
              const Icon = method.icon;
              return (
                <a
                  key={method.label}
                  href={method.href}
                  target={method.href.startsWith("http") ? "_blank" : undefined}
                  rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group bg-glacier rounded-2xl p-8 border border-border hover:border-alpine transition-all duration-300 hover:shadow-lg"
                >
                  <div className="flex items-start gap-5">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-alpine/10 flex items-center justify-center group-hover:bg-alpine transition-colors">
                      <Icon className="w-6 h-6 text-alpine group-hover:text-glacier transition-colors" />
                    </div>
                    <div>
                      <span className="font-mono text-alpine text-xs tracking-[0.2em] uppercase block mb-1">
                        {method.label}
                      </span>
                      <h3 className="font-heading font-semibold text-lg text-peak mb-2">
                        {method.value}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {method.description}
                      </p>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground text-sm">
              Etkinliklerimiz ücretsizdir ve herkese açıktır. Topluluğa katılmak için Instagram'dan bizi takip et.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}