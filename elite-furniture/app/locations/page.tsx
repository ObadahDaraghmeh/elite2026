import Reveal from "@/components/Reveal";
import { STORE } from "@/lib/store";
import { ExternalLink, MapPin, Phone, MessageCircle } from "lucide-react";

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Reveal className="rounded-[var(--radius-xl)] border border-black/10 dark:border-white/10 p-8 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Locations</h1>
        <p className="mt-2 opacity-80 max-w-3xl">
          Visit our Cincinnati showroom or message us for availability, delivery quotes, and next-day options.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-black/10 dark:border-white/10 p-5">
            <div className="font-semibold">Elite Furniture — Main Showroom</div>
            <div className="mt-2 text-sm opacity-80">
              {STORE.addressLine1}<br />
              {STORE.city}, {STORE.state} {STORE.zip}<br />
              {STORE.phoneDisplay}
            </div>
            <div className="mt-3 text-sm opacity-80">
              Call or text for availability
            </div>
            <div className="mt-4 text-sm">
              <a className="inline-flex items-center gap-2 underline" href={STORE.googleMapsUrl} target="_blank" rel="noreferrer">
                <MapPin className="h-4 w-4" /> Open in Google Maps <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-black/10 dark:border-white/10 p-5">
            <div className="font-semibold">Delivery Area</div>
            <p className="mt-2 text-sm opacity-80">
              Need delivery? Text us your ZIP code + the item you want and we’ll quote your fastest option.
            </p>
            <div className="mt-4 flex gap-2">
              <a
                className="inline-flex items-center gap-2 rounded-xl bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink px-4 py-2 text-sm shadow-glow-sm"
                href={`sms:${STORE.smsE164}`}
              >
                <MessageCircle className="h-4 w-4" /> Text for Delivery Quote
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
                href={`tel:${STORE.phoneE164}`}
              >
                <Phone className="h-4 w-4" /> Call
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
