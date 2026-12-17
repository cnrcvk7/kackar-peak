import React from "react";
import { Image } from "@/components/ui/image";
import { Coffee } from "lucide-react";

const BREW_IMG = "/images/kahve.jpeg";

const tags = ["V60 demleme", "Chemex", "Premium çekirdek", "Manzarda ikram", "Her zaman ücretsiz"];

export default function SignatureExperience() {
  return (
    <section className="relative bg-peak py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={BREW_IMG}
          alt="Etkinlik sonunda kahve ikramı"
          fittingType="fill"
          focalPointY={0.5}
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-peak/85" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-alpine mb-6">
          <Coffee className="w-7 h-7 text-glacier" />
        </div>
        <span className="font-mono text-alpine text-xs tracking-[0.3em] uppercase mb-4 block">
          İmza Deneyimimiz
        </span>
        <h2 className="font-heading font-bold text-glacier text-4xl md:text-5xl lg:text-6xl mb-6 text-balance">
          Her etkinliğin sonunda taze demlenmiş kahve.
        </h2>
        <p className="font-body text-glacier/70 text-lg leading-relaxed mb-12 max-w-2xl mx-auto">
          Kaçkar Peak'te spor tek başına gelmez. Koşunun, yürüyüşün, pedalın ardından; manzaranın en güzel yerinde elimizle demlediğimiz premium kahveyi ücretsiz ikram ediyoruz. Yayla sırtında bir V60, koşu sonrası sıcak bir fincan — bizi bir araya getiren asıl ritüel bu.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-sm text-glacier/80 px-4 py-2 rounded-full border border-glacier/20 bg-peak/40 md:backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}