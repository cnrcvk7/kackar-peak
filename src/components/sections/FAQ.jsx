import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Etkinlikler ücretsiz mi?",
    a: "Buluşmalarımız ve kahve ikramlarımız ücretsizdir. Sadece özel konseptli veya dış lokasyonlu bazı etkinliklerimiz ücretli olabilir, detayları ilanlarda belirtiyoruz.",
  },
  {
    q: "Spor geçmişim yok, katılabilir miyim?",
    a: "Kesinlikle. Seviyen ne olursa olsun herkes kendi ritminde katılabilir.",
  },
  {
    q: "Yanımda ne getirmeliyim?",
    a: "Kıyafetin, suyun ve branşa göre matın yeterli. Ekstra ekipman gerekirse etkinlik duyurusunda paylaşıyoruz.",
  },
  {
    q: "Programı nereden takip edebilirim?",
    a: "Haftalık buluşma yeri, saatleri ve detayları Instagram ve WhatsApp grubumuzdan paylaşıyoruz.",
  },
  {
    q: "Yağmurlu havada etkinlik yapılıyor mu?",
    a: "Hava durumuna göre rotayı güncelliyor veya güvenli alternatif alanlara geçiyoruz.",
  },
  {
    q: "Yaş veya seviye sınırı var mı?",
    a: "Her yaştan ve performans seviyesinden katılımcıya açığız. Kendine güvenmen ve hareket etmek istemen yeterli.",
  },
  {
    q: "Evcil hayvanımla katılabilir miyim?",
    a: "Açık hava yürüyüşü ve koşu etkinliklerimize patili dostunla katılmandan mutluluk duyarız.",
  },
];

function FAQItem({ faq, isOpen, onClick }) {
  return (
    <div className="border-b border-peak/10">
      <button
        onClick={onClick}
        className="flex items-center justify-between w-full py-6 text-left gap-4"
      >
        <span className="font-heading font-medium text-peak text-lg md:text-xl">{faq.q}</span>
        <ChevronDown
          className={`w-5 h-5 text-alpine flex-shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-out ${isOpen ? "max-h-60" : "max-h-0"}`}>
        <p className="pb-6 text-peak/60 text-base leading-relaxed pr-8">{faq.a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-glacier py-24 lg:py-32">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="font-mono text-alpine text-xs tracking-[0.3em] uppercase mb-4 block">
            SSS
          </span>
          <h2 className="font-heading font-bold text-peak text-4xl md:text-5xl lg:text-6xl tracking-tight">
            Sık Sorulan Sorular
          </h2>
        </div>

        <div className="border-t border-peak/10">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}