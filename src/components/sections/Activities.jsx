import React from "react";
import { Footprints, Dumbbell, Flower, Mountain } from "lucide-react";

const activities = [
  {
    icon: Footprints,
    title: "Koşu / Trail",
    desc: "Şehirde veya doğada, her tempoda birlikte koşuyoruz.",
  },
  {
    icon: Mountain,
    title: "Hiking",
    desc: "Kaçkar'ın patikalarında birlikte yükseliyoruz.",
  },
  {
    icon: Dumbbell,
    title: "Pilates",
    desc: "Güç ve denge için açık havada çalışıyoruz.",
  },
  {
    icon: Flower,
    title: "Yoga",
    desc: "Dağın sırtında, günün ilk ışığıyla nefes alıyoruz.",
  },
];

export default function Activities() {
  return (
    <section id="activities" className="bg-glacier py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="font-mono text-alpine text-xs tracking-[0.3em] uppercase mb-4 block">
            Aktiviteler
          </span>
          <h2 className="font-heading font-bold text-peak text-4xl md:text-5xl lg:text-6xl tracking-tight text-balance">
            Her hareket için bir yer var
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((act, i) => (
            <div
              key={i}
              className="group bg-mist rounded-2xl p-8 border border-peak/5 hover:border-alpine/30 hover:bg-glacier transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-peak flex items-center justify-center mb-6 group-hover:bg-alpine transition-colors duration-300">
                <act.icon className="w-7 h-7 text-glacier" />
              </div>
              <h3 className="font-heading font-bold text-peak text-2xl mb-3">{act.title}</h3>
              <p className="font-body text-peak/60 text-base leading-relaxed">{act.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}