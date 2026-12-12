import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import TopoBg from "@/components/TopoBg";

export default function CTA() {
  return (
    <section className="relative bg-alpine py-24 lg:py-32 overflow-hidden">
      <TopoBg className="text-peak opacity-10" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <h2 className="font-heading font-bold text-glacier text-4xl md:text-5xl lg:text-6xl mb-6 text-balance">
          Yola çıkmaya hazır mısın?
        </h2>
        <p className="font-body text-glacier/80 text-lg md:text-xl mb-10 max-w-xl mx-auto text-balance">
          Bir sonraki buluşmada seni de aramızda görmek istiyoruz. Kayıt bir dakika, geri kalanı sana kalmış.
        </p>
        <a
          href="https://www.instagram.com/kackarpeak/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button className="bg-peak hover:bg-peak/90 text-glacier font-heading font-medium px-10 h-14 text-base group">
            Topluluğa Katıl
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </a>
      </div>
    </section>
  );
}