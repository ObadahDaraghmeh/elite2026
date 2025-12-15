import Reveal from "@/components/Reveal";

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Reveal className="rounded-[var(--radius-xl)] border border-black/10 dark:border-white/10 p-8 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Policies</h1>
        <p className="mt-2 opacity-80 max-w-3xl">
          These are standard starting policies. Replace with your official terms. For best results, keep language simple and customer-friendly.
        </p>

        <div className="mt-8 grid gap-4">
          <Policy title="Delivery & Assembly">
            Delivery timelines depend on availability and destination. Assembly options may be available for an additional fee.
            We will confirm your delivery window after purchase/reservation.
          </Policy>

          <Policy title="Returns & Exchanges">
            All sales are final on clearance/closeout items. For eligible items, return/exchange requests must be made within
            your stated window and items must be in original condition. Delivery fees are generally non-refundable.
          </Policy>

          <Policy title="Warranty">
            Manufacturer warranties vary by product. We will provide warranty details upon request or at time of purchase.
          </Policy>

          <Policy title="Financing">
            Financing is subject to approval by the financing provider. Terms vary by customer and provider.
          </Policy>

          <Policy title="Privacy">
            We only use customer information to process orders, provide updates, and improve service. We do not sell personal data.
          </Policy>
        </div>
      </Reveal>
    </div>
  );
}

function Policy({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-black/10 dark:border-white/10 p-5">
      <div className="font-semibold">{title}</div>
      <div className="mt-2 text-sm opacity-80">{children}</div>
    </div>
  );
}
