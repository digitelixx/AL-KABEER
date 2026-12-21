import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Building2, MapPin } from "lucide-react";
import { Section, SectionHeading } from "@/components/Section";
import { HAJJ_2027_HOTELS, type HajjHotel, type HotelCity } from "@/data/hotels";
import { SITE, whatsappLink } from "@/data/site";

export const Route = createFileRoute("/hajj-2027-hotels")({
  head: () => ({
    meta: [
      { title: `Hajj 2027 Hotels | ${SITE.shortName}` },
      {
        name: "description",
        content:
          "Explore Makkah and Madinah hotels for Hajj 2027 with AL-KABEER Tours & Travels.",
      },
    ],
  }),
  component: Hajj2027HotelsPage,
});

function HotelCard({ hotel }: { hotel: HajjHotel }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = hotel.images[activeIndex] ?? hotel.images[0];

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        <img
          src={activeImage}
          alt={`${hotel.name} view ${activeIndex + 1}`}
          className="h-full w-full object-cover transition-transform duration-300"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground">
          <MapPin className="size-3.5" aria-hidden="true" />
          {hotel.city === "makkah" ? "Makkah" : "Madinah"}
        </span>
      </div>

      <div className="p-5">
        <h3 className="font-display text-xl font-bold text-foreground">
          {hotel.name}
        </h3>

        {hotel.images.length > 1 && (
          <div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-6">
            {hotel.images.map((img, idx) => (
              <button
                key={img}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${hotel.name} photo ${idx + 1}`}
                className={`overflow-hidden rounded-lg border-2 transition-all ${
                  idx === activeIndex
                    ? "border-gold ring-2 ring-gold/30"
                    : "border-transparent opacity-75 hover:opacity-100"
                }`}
              >
                <img
                  src={img}
                  alt=""
                  className="aspect-square h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <span className="text-xs font-medium text-muted-foreground">
            {hotel.images.length} Photos
          </span>
          <a
            href={whatsappLink(
              `Assalamu alaikum, I would like details about ${hotel.name} for Hajj 2027.`
            )}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-primary px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Enquire Now
          </a>
        </div>
      </div>
    </div>
  );
}

function Hajj2027HotelsPage() {
  const [filter, setFilter] = useState<"all" | HotelCity>("all");

  const makkahHotels = HAJJ_2027_HOTELS.filter((h) => h.city === "makkah");
  const madinahHotels = HAJJ_2027_HOTELS.filter((h) => h.city === "madinah");

  return (
    <>
      <section className="bg-primary py-14 text-primary-foreground sm:py-18">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.25em] text-gold">
            Hajj 2027 Accommodation
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Hajj 2027 Hotels
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-primary-foreground/85 sm:text-base">
            Explore our selected hotels in Makkah and Madinah for Hajj 2027.
          </p>

          <div className="mt-8 inline-flex flex-wrap justify-center gap-2 rounded-full bg-white/10 p-1.5">
            {(
              [
                { key: "all", label: "All Hotels" },
                { key: "makkah", label: "Makkah Hotels" },
                { key: "madinah", label: "Madinah Hotels" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all sm:text-sm ${
                  filter === tab.key
                    ? "bg-gold text-foreground shadow-sm"
                    : "text-primary-foreground/90 hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {(filter === "all" || filter === "makkah") && (
        <Section>
          <SectionHeading
            eyebrow="Makkah Al-Mukarramah"
            title="Makkah Hotels"
            subtitle="Comfortable stays close to Masjid al-Haram for Hajj 2027."
          />
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {makkahHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        </Section>
      )}

      {(filter === "all" || filter === "madinah") && (
        <Section className={filter === "all" ? "bg-surface" : ""}>
          <SectionHeading
            eyebrow="Madinah Al-Munawwarah"
            title="Madinah Hotels"
            subtitle="Peaceful accommodation near Masjid an-Nabawi for Hajj 2027."
          />
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {madinahHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        </Section>
      )}

      <Section>
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-border bg-card p-8 text-center sm:flex-row sm:text-left">
          <div className="flex items-start gap-4">
            <div className="hidden rounded-xl bg-primary/10 p-3 text-primary sm:block">
              <Building2 className="size-6" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Need help choosing a Hajj 2027 package?
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Speak with our Mumbai, Kolkata, or Gujarat team for room sharing and departure details.
              </p>
            </div>
          </div>
          <a
            href={whatsappLink("Assalamu alaikum, I would like to enquire about Hajj 2027 hotels and packages.")}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 rounded-full bg-gold px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-foreground transition-all hover:bg-gold/85"
          >
            WhatsApp Us
          </a>
        </div>
      </Section>
    </>
  );
}
