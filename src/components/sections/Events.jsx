import React from "react";
import { Coffee, MapPin, Clock, Mountain } from "lucide-react";
import eventsData from "@/data/events.json";

const activityLabels = {
  run: "Koşu / Trail",
  hike: "Hiking",
  pilates: "Pilates",
  yoga: "Yoga"
};

const months = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];

function parseDate(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return { day: d, month: months[m - 1], year: y, date: new Date(y, m - 1, d) };
}

function todayLocal() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export default function Events() {
  const today = todayLocal();
  const upcoming = eventsData
    .filter((e) => {
      if (!e.date) return false;
      const { date } = parseDate(e.date);
      return date >= today;
    })
    .sort((a, b) => parseDate(a.date).date - parseDate(b.date).date);

  return (
    <section id="events" className="bg-peak text-glacier py-24 lg:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-alpine text-xs tracking-[0.3em] uppercase mb-4 block">
              Takvim
            </span>
            <h2 className="font-heading font-bold text-glacier text-4xl md:text-5xl lg:text-6xl tracking-tight">
              Yaklaşan Etkinlikler
            </h2>
          </div>
          <p className="font-body text-glacier/60 text-base max-w-md">
            Her hafta buluşuyoruz. Detaylar Instagram ve WhatsApp grubumuzda paylaşılıyor.
          </p>
        </div>

        {upcoming.length === 0 ?
        <div className="text-center py-20 border border-glacier/10 rounded-2xl">
            <Mountain className="w-12 h-12 text-glacier/30 mx-auto mb-4" />
            <p className="font-heading text-glacier/60 text-xl mb-2">Henüz planlanmış etkinlik yok</p>
            <p className="font-body text-glacier/40 text-sm">
              Yakında yeni buluşmalar burada duyurulacak.
            </p>
          </div> :

        <div className="flex gap-5 overflow-x-auto pb-6 snap-x snap-mandatory -mx-6 px-6 lg:mx-0 lg:px-0">
            {upcoming.map((event) => {
            const { day, month } = parseDate(event.date);
            return (
              <div
                key={event.id}
                className="flex-shrink-0 w-[300px] snap-start bg-peak/60 border border-glacier/10 rounded-2xl overflow-hidden hover:border-alpine/40 transition-colors">

                  <div className="flex items-start gap-4 p-6 border-b border-glacier/10">
                    <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-alpine flex flex-col items-center justify-center">
                      <span className="font-mono font-bold text-2xl text-glacier leading-none">{day}</span>
                      <span className="font-mono text-xs text-glacier/80 uppercase">{month}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-heading font-bold text-glacier text-lg mb-1 truncate">
                        {event.title}
                      </h3>
                      <p className="font-mono text-alpine text-xs uppercase tracking-wider">
                        {activityLabels[event.activity_type] || event.activity_type || ""}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      {event.is_free ?
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-glacier/10 text-glacier/80">
                          Ücretsiz
                        </span> :
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-glacier/10 text-glacier/80">
                          {event.price} ₺
                        </span>
                    }
                    </div>

                    {event.time &&
                  <div className="flex items-center gap-2 text-glacier/70 text-sm">
                        <Clock className="w-4 h-4 text-alpine flex-shrink-0" />
                        <span>{event.time}</span>
                      </div>
                  }
                    {event.location &&
                  <div className="flex items-center gap-2 text-glacier/70 text-sm">
                        <MapPin className="w-4 h-4 text-alpine flex-shrink-0" />
                        <span className="truncate">{event.location}</span>
                      </div>
                  }
                    {event.coffee_type &&
                  <div className="flex items-center gap-2 text-glacier/70 text-sm">
                        <Coffee className="w-4 h-4 text-alpine flex-shrink-0" />
                        <span>{event.coffee_type}</span>
                      </div>
                  }
                    {event.description &&
                  <p className="text-glacier/50 text-sm leading-relaxed pt-2 line-clamp-2">
                        {event.description}
                      </p>
                  }
                  </div>
                </div>);

          })}
          </div>
        }
      </div>
    </section>);

}
