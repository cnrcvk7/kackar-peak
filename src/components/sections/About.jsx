import React from "react";
import { Image } from "@/components/ui/image";
import TopoBg from "@/components/TopoBg";

const ABOUT_IMG = "/images/bunla8.jpeg";

const stats = [
{ value: "100+", label: "Topluluk", desc: "Aktif üye ve büyüyen bir aile" },
{ value: "4", label: "Branş", desc: "Ko\u015Fu \xB7 Pilates \xB7 Yoga \xB7 Trekking" },
{ value: "Haftada 2", label: "Buluşma", desc: "Düzenli, ücretsiz ve herkese açık" },
{ value: "2026", label: "Kuruluş", desc: "Doğada başlayan yeni bir yolculuk" }];


export default function About() {
  return (
    <section id="about" className="relative bg-mist py-24 lg:py-32 overflow-hidden">
      <TopoBg className="text-peak opacity-[0.04]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <span className="font-mono text-alpine text-xs tracking-[0.3em] uppercase mb-4 block">
              Biz Kimiz
            </span>
            <h2 className="font-heading font-bold text-peak text-4xl md:text-5xl lg:text-6xl tracking-tight mb-6 text-balance">
              Küçük bir grup arkadaştan, büyüyen bir harekete.
            </h2>
            <p className="font-body text-peak/70 text-lg leading-relaxed">
              Kaçkar Peak, sporun doğayla, doğanın insanla buluştuğu bir topluluk. Bizim için mesele sadece koşmak, yürümek ya da daha yükseğe çıkmak değil; hareket etmek, sınırlarımızı keşfetmek ve bunu birlikte yapmak. Rekabetten çok dayanışmaya, performanstan çok sürekliliğe inanıyoruz. Her seviye, her tempo ve herkes için burada bir yer var.
            </p>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={ABOUT_IMG}
                alt="Kaçkar Peak topluluğu dağda"
                fittingType="fill"
                focalPointY={0.35}
                className="w-full h-full" />
              
            </div>
            <div className="absolute -bottom-6 -left-6 bg-alpine text-glacier px-6 py-4 rounded-xl shadow-xl hidden md:block">
              <p className="font-mono text-2xl font-bold">3937m</p>
              <p className="font-body text-xs">Kaçkar Zirvesi</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) =>
          <div
            key={i}
            className="bg-glacier rounded-2xl p-6 lg:p-8 border border-peak/5"
            style={{ marginTop: i % 2 === 1 ? "1.5rem" : "0" }}>
            
              <p className="font-mono font-bold text-3xl lg:text-4xl text-alpine mb-2">
                {stat.value}
              </p>
              <p className="font-heading font-semibold text-peak text-lg mb-2">{stat.label}</p>
              <p className="font-body text-peak/60 text-sm leading-relaxed">{stat.desc}</p>
            </div>
          )}
        </div>
      </div>
    </section>);

}