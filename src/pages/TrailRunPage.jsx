import React from "react";
import { ArrowLeft, Mountain } from "lucide-react";
import TopoBg from "@/components/TopoBg";
import Footer from "@/components/Footer";

const LOGO_IMG = "/images/logo.png";

const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdO0dLhYbmSIJvOnFg0mT-xGFaKzayMWwfxgTMDC3kf7V0fTg/viewform";

export default function TrailRunPage() {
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
            <Mountain className="w-7 h-7 text-glacier" />
          </div>
          <span className="font-mono text-alpine text-xs tracking-[0.3em] uppercase mb-4 block">
            Trail Run
          </span>
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight text-balance mb-6">
            Kaçkar Peak Trail Run Başvurusu
          </h1>
          <p className="text-glacier/70 text-lg leading-relaxed max-w-2xl mx-auto">
            Yüksek irtifa, teknik ve kayalık parkur. Katılım için sağlık, deneyim ve ekipman ön
            değerlendirmesi yapıyoruz.
          </p>
        </div>
      </section>

      <section className="bg-mist py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-alpine hover:underline mb-4"
          >
            Form görünmüyor mu? Yeni sekmede aç &rarr;
          </a>
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src={`${FORM_URL}?embedded=true`}
              title="Trail Run Başvuru Formu"
              loading="lazy"
              className="w-full border-0 h-[2600px] md:h-[2200px]"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
