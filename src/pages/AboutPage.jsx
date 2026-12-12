import React from "react";
import { ArrowLeft, Mountain } from "lucide-react";
import TopoBg from "@/components/TopoBg";
import Footer from "@/components/Footer";

const LOGO_IMG = "/images/logo.png";

const ABOUT_IMG = "/images/bunla8.jpeg";

export default function AboutPage() {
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
            Hakkımızda
          </span>
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight text-balance mb-6">
            Sporun doğayla, doğanın insanla buluştuğu topluluk
          </h1>
          <p className="text-glacier/70 text-lg leading-relaxed max-w-2xl mx-auto">
            Kaçkar Peak, doğa sporları tutkunlarını bir araya getiren bir topluluk platformudur.
          </p>
        </div>
      </section>

      <section className="bg-mist py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="space-y-6 text-peak leading-relaxed max-w-3xl">
            <h2 className="font-heading font-bold text-2xl md:text-3xl">
              Kimler için?
            </h2>
            <p>
              İster deneyimli bir koşucu olun, ister yeni başlayan bir yürüyüşçü, ister pilates
              veya yoga arayan bir doğa sever — Kaçkar Peak her seviyeden sporcuyu kucaklar.
              Etkinliklerimiz farklı zorluk seviyelerine göre düzenlenir ve herkesin kendi
              temposunda katılımına olanak tanır. Her etkinliğin sonunda taze demleme kahve
              ikramımızla, sporun yanında sohbetin de tadını çıkarıyoruz. Etkinliklerimiz
              ücretsizdir ve herkese açıktır.
            </p>

            <h2 className="font-heading font-bold text-2xl md:text-3xl pt-6">
              Bizi kim oluşturuyor?
            </h2>
            <p>
              Bizi oluşturan ekip, doğada spor yapmayı ve birlikte keşfetmeyi seven bir grup
              gönüllü sporcu ve doğa tutkunudur. Amacımız sadece spor yapmak değil, aynı zamanda
              dayanışma, doğa sevgisi ve birlikte hareket kültürünü yaygınlaştırmaktır. Her
              etkinlikte yeni yüzler tanıyor, yeni rotalar keşfediyor ve birlikte büyüyoruz.
              Doğada başlayan yeni bir yolculukta sen de bize katıl.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}