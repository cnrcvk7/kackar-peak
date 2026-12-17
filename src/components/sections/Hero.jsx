import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { Image } from "@/components/ui/image";
import TopoBg from "@/components/TopoBg";

const HERO_IMG = "/images/arkaplan.jpeg";
export default function Hero() {
  return (
    <section id="top" className="relative h-screen min-h-[600px] w-full overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={HERO_IMG}
          alt="Kaçkar Dağları"
          fittingType="fill"
          focalPointY={0.45}
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-peak/60 via-peak/30 to-peak/90" />
        <TopoBg className="text-alpine opacity-20" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6 pt-72">
        <span
          className="font-mono text-alpine text-xs md:text-sm tracking-[0.3em] uppercase mb-6 animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          Topluluk · Hareket · Aidiyet
        </span>
        <h1
          className="font-heading font-bold text-glacier text-5xl md:text-7xl lg:text-8xl tracking-tight mb-6 text-balance animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          HAREKETİN
          <br />
          ZİRVESİ
        </h1>
        <p
          className="font-body text-glacier/80 text-lg md:text-xl max-w-2xl mb-10 text-balance animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          Sadece bir koşu değil, doğayla buluşan bir hareketin parçası ol. Sınır yok, seviye yok, sadece biz varız.
        </p>
        <div
          className="flex flex-col sm:flex-row gap-4 animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          <a
            href="https://www.instagram.com/kackarpeak/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-alpine hover:bg-alpine/90 text-glacier font-heading font-medium px-8 h-14 text-base">
              Topluluğa Katıl
            </Button>
          </a>
          <a href="/trail-run">
            <Button
              variant="outline"
              className="border-glacier/30 text-glacier hover:bg-glacier/10 hover:text-glacier font-heading font-medium px-8 h-14 text-base"
            >
              Trail Run'a Başvur
            </Button>
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="font-mono text-glacier/50 text-[10px] tracking-[0.3em] uppercase">
          Kaydır
        </span>
        <ArrowDown className="w-4 h-4 text-glacier/50 animate-bounce" />
      </div>
    </section>
  );
}