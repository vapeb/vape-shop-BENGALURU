import { CheckCircle2, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    initial: "R",
    name: "Rahul M.",
    location: "Verified Buyer • Koramangala 5th Block",
    product: "IGET Move B50000",
    time: "Yesterday",
    quote:
      "Ordered the IGET Move B50000 Blueberry Raspberry Ice around 3 PM and received it in Koramangala by 3:35 PM. Scanned the QR code on the box and it verified 100% genuine on the official brand site.",
  },
  {
    initial: "A",
    name: "Arjun K.",
    location: "Verified Buyer • Indiranagar 100ft Rd",
    product: "ELFBAR Ice King 40K",
    time: "2 days ago",
    quote:
      "Really smooth ordering experience on WhatsApp. The plain discreet packaging was tamper-proof and delivered within 35 minutes to Indiranagar. Cooling control on the Ice King 40K is great.",
  },
  {
    initial: "V",
    name: "Vikram S.",
    location: "Verified Buyer • Whitefield ITPL",
    product: "IQOS ILUMA i One",
    time: "3 days ago",
    quote:
      "Got the IQOS ILUMA i One Slate Blue Kit factory-sealed with genuine packaging. Rider reached my Whitefield office gate in under 45 minutes. Super responsive WhatsApp support.",
  },
  {
    initial: "P",
    name: "Pooja M.",
    location: "Verified Buyer • HSR Layout Sector 2",
    product: "ELFBAR Raya D3 Pro",
    time: "4 days ago",
    quote:
      "Fast delivery right near 27th Main HSR Layout. Original ELFBAR Raya D3 Pro Black Gold with scratch-off verification seal. Battery lasts remarkably long and flavor stays consistent.",
  },
  {
    initial: "A",
    name: "Aman S.",
    location: "Verified Buyer • Bellandur ORR",
    product: "VGOD Cubano Black",
    time: "5 days ago",
    quote:
      "The VGOD Cubano Black 60W combo with 30ml nic salt is top notch. Ordered in the evening and the rider arrived in 35 minutes at Bellandur. Very reliable service.",
  },
  {
    initial: "R",
    name: "Rohan B.",
    location: "Verified Buyer • MG Road",
    product: "Pro Tube 60W Kit",
    time: "5 days ago",
    quote:
      "Genuine Pro Tube 60W Refillable Kit with sealed box and zero leakage. Quick confirmation on WhatsApp and fast doorstep delivery near MG Road.",
  },
];

export function Testimonials() {
  return (
    <section id="reviews" className="border-t border-red-100 bg-white py-9 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-wider text-red-600">
            Reviews
          </p>
          <h2 className="mt-1 text-xl font-extrabold tracking-tight text-neutral-900 sm:text-2xl">
            Loved across Bangalore
          </h2>
          <div className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50/60 px-3.5 py-1 text-xs font-semibold text-neutral-700">
            <div className="flex items-center gap-0.5 text-red-600" aria-hidden="true">
              <Star className="h-3.5 w-3.5 fill-red-600" />
              <Star className="h-3.5 w-3.5 fill-red-600" />
              <Star className="h-3.5 w-3.5 fill-red-600" />
              <Star className="h-3.5 w-3.5 fill-red-600" />
              <Star className="h-3.5 w-3.5 fill-red-600" />
            </div>
            <span className="font-extrabold text-neutral-900">5.0</span>
            <span className="text-neutral-400">•</span>
            <span>Bangalore Customer Feedback</span>
          </div>
        </div>

        {/* 3x2 Review Cards Grid */}
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-4 shadow-xs transition hover:border-red-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-red-600" aria-hidden="true">
                    <Star className="h-3.5 w-3.5 fill-red-600" />
                    <Star className="h-3.5 w-3.5 fill-red-600" />
                    <Star className="h-3.5 w-3.5 fill-red-600" />
                    <Star className="h-3.5 w-3.5 fill-red-600" />
                    <Star className="h-3.5 w-3.5 fill-red-600" />
                  </div>
                  <span className="rounded-md border border-red-100 bg-red-50 px-2 py-0.5 text-[10px] font-bold text-red-700">
                    {item.product}
                  </span>
                </div>

                <p className="mt-3 text-xs italic leading-relaxed text-neutral-600">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-600 text-xs font-extrabold text-white"
                    aria-hidden="true"
                  >
                    {item.initial}
                  </div>
                  <div>
                    <p className="flex items-center gap-1 text-xs font-extrabold text-neutral-900">
                      <span>{item.name}</span>
                      <CheckCircle2 className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
                    </p>
                    <p className="text-[10px] text-neutral-500">{item.location}</p>
                  </div>
                </div>
                <span className="text-[10px] font-medium text-neutral-400">
                  {item.time}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
