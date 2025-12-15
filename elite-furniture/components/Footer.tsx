import Link from "next/link";
import FinancingCTA from "@/components/FinancingCTA";
import { STORE } from "@/lib/store";
import InquiryForm from "@/components/InquiryForm";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10">
      <FinancingCTA />

      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="font-semibold">Elite Furniture</div>
            <p className="mt-2 text-sm opacity-75">
              Affordable furniture, flexible financing, and fast local service in Cincinnati. Text or call for availability.
            </p>

            <div className="mt-4 text-sm">
              <div className="opacity-70">Showroom</div>
              <div className="mt-1">
                {STORE.addressLine1}
                <br />
                {STORE.city}, {STORE.state} {STORE.zip}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={`tel:${STORE.phoneTel}`}
                className="inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
              >
                Call {STORE.phoneDisplay}
              </a>
              <a
                href={STORE.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
              >
                Open in Maps
              </a>
            </div>
          </div>

          <div>
            <div className="font-semibold">Shop</div>
            <ul className="mt-3 space-y-2 text-sm opacity-80">
              <li>
                <Link className="hover:underline" href="/rooms/living">
                  Living Room
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/rooms/dining">
                  Dining Room
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/rooms/bedrooms">
                  Bedrooms
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/promotions">
                  Weekly Promotions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-semibold">Company</div>
            <ul className="mt-3 space-y-2 text-sm opacity-80">
              <li>
                <Link className="hover:underline" href="/about">
                  About
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/locations">
                  Locations
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/policies">
                  Policies
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/financing">
                  Financing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-semibold">Quick Inquiry</div>
            <p className="mt-2 text-sm opacity-75">
              Ask about availability, colors, chair counts (4/6/8), delivery, or weekly specials.
            </p>
            <div className="mt-4">
              <InquiryForm />
            </div>

            <div className="mt-5 text-xs opacity-60">
              © {new Date().getFullYear()} Elite Furniture. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
