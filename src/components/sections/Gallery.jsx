import React, { useRef, useState, useCallback, useEffect } from "react";
import { Image } from "@/components/ui/image";
import {
  Dialog,
  DialogContent,
  DialogClose,
} from "@/components/ui/dialog";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const galleryImages = [
  { src: "/images/gallery-01.jpeg", alt: "Kaçkar Peak grubu dağda", span: "lg:col-span-2 lg:row-span-2" },
  { src: "/images/gallery-02.jpeg", alt: "Patikada yürüyüş", span: "" },
  { src: "/images/gallery-03.jpeg", alt: "Isınma hareketleri", span: "" },
  { src: "/images/gallery-04.jpeg", alt: "Yokuş yukarı yürüyüş", span: "" },
  { src: "/images/gallery-05.jpeg", alt: "Büyük grup fotoğrafı", span: "lg:col-span-2" },
  { src: "/images/gallery-06.jpeg", alt: "Açık hava egzersizi", span: "" },
  { src: "/images/gallery-07.jpeg", alt: "Zirve posu", span: "" },
  { src: "/images/gallery-08.jpeg", alt: "Patikada koşu ve köpek", span: "" },
  { src: "/images/gallery-09.jpeg", alt: "Kaçkar Peak rozetli portre", span: "" },
  { src: "/images/gallery-10.jpeg", alt: "Dört dağcı zirveyi işaret ediyor", span: "lg:col-span-2" },
  { src: "/images/gallery-11.jpeg", alt: "Dağ yamacında büyük grup", span: "lg:col-span-2" },
  { src: "/images/gallery-12.jpeg", alt: "Spor sahasında koşu", span: "" },
  { src: "/images/gallery-13.jpeg", alt: "Dağda kahkaha", span: "" },
  { src: "/images/gallery-14.jpeg", alt: "Stüdyoda grup dersi", span: "" },
  { src: "/images/gallery-15.jpeg", alt: "Patikada sıra halinde yürüyüş", span: "" },
  { src: "/images/gallery-16.jpeg", alt: "Kadın grubu fotoğrafı", span: "" },
  { src: "/images/gallery-17.jpeg", alt: "Sisli dağda selfie", span: "" },
];

function GalleryItem({ src, alt, span, onClick }) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateX = (y / rect.height) * -6;
    const rotateY = (x / rect.width) * 6;
    el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "perspective(900px) rotateX(0) rotateY(0) scale(1)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative overflow-hidden rounded-2xl group cursor-pointer transition-transform duration-200 ease-out ${span}`}
      style={{ minHeight: "200px" }}
    >
      <Image
        src={src}
        alt={alt}
        fittingType="fill"
        decoding="async"
        className="w-full h-full min-h-[200px] group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-peak/0 group-hover:bg-peak/20 transition-colors duration-300" />
    </div>
  );
}

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState(null);
  const isOpen = openIndex !== null;

  const close = useCallback(() => setOpenIndex(null), []);
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + 1) % galleryImages.length)),
    []
  );
  const prev = useCallback(
    () =>
      setOpenIndex((i) =>
        i === null ? i : (i - 1 + galleryImages.length) % galleryImages.length
      ),
    []
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close, next, prev]);

  return (
    <section id="gallery" className="bg-mist py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="font-mono text-alpine text-xs tracking-[0.3em] uppercase mb-4 block">
            Galeri
          </span>
          <h2 className="font-heading font-bold text-peak text-4xl md:text-5xl lg:text-6xl tracking-tight text-balance">
            Yoldan kareler
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[200px] gap-4">
          {galleryImages.map((img, i) => (
            <GalleryItem
              key={i}
              src={img.src}
              alt={img.alt}
              span={img.span}
              onClick={() => setOpenIndex(i)}
            />
          ))}
        </div>
      </div>

      <Dialog open={isOpen} onOpenChange={(o) => !o && close()}>
        <DialogContent
          className="max-w-[90vw] max-h-[90vh] p-0 bg-peak border-none overflow-hidden flex items-center justify-center sm:rounded-2xl [&>button:last-of-type]:hidden"
        >
          {isOpen && (
            <img
              src={galleryImages[openIndex].src}
              alt={galleryImages[openIndex].alt}
              className="max-w-[90vw] max-h-[90vh] w-auto h-auto object-contain"
            />
          )}
          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-glacier/10 hover:bg-glacier/20 text-glacier flex items-center justify-center transition-colors"
            aria-label="Önceki"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-glacier/10 hover:bg-glacier/20 text-glacier flex items-center justify-center transition-colors"
            aria-label="Sonraki"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          <DialogClose asChild>
            <button
              className="absolute top-3 right-3 w-11 h-11 rounded-full bg-glacier/10 hover:bg-glacier/20 text-glacier flex items-center justify-center transition-colors"
              aria-label="Kapat"
            >
              <X className="w-6 h-6" />
            </button>
          </DialogClose>
        </DialogContent>
      </Dialog>
    </section>
  );
}