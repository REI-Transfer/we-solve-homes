import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Check } from "lucide-react";
import { CheckHero } from "@/components/check/check-hero";
import { StickyCheckCta, ScrollToCheckButton } from "@/components/check/sticky-cta";
import { buildBrand, marketPhrase } from "@/lib/brand";
import config from "@/lib/config";

// Mobile-first test page (Roman, We Solve Homes, 2026-12): one call to action, the
// address box first, a short page. Same seller form, service-area check, pixel and
// funnel tracking as "/"; the funnel dashboard splits the two pages by path.
// Not linked from "/" and not indexed: it only gets the traffic the ads send to it.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

const STEPS = [
  { title: "Enter your address", body: "Then answer a few quick questions about the house. It takes about two minutes." },
  { title: "We check if it's a fit", body: "We look at the property and recent sales nearby. If we can buy it, you get a cash offer within 24 hours." },
  { title: "You pick the closing date", body: "As soon as 7 days, or later if you need time to move. We pay the closing costs." },
];

const COMPARE = [
  { label: "Repairs", us: "None, sell as-is", them: "Often $5K to $30K+" },
  { label: "Agent fees", us: "$0", them: "5% to 6% of the price" },
  { label: "Closing costs", us: "We pay them", them: "You pay them" },
  { label: "Showings", us: "None", them: "Strangers in your home" },
  { label: "Time to close", us: "7 to 30 days", them: "90 to 180+ days" },
  { label: "Price after inspection", us: "Stays the same", them: "Can be renegotiated" },
];

const FAQ = [
  {
    q: "Is there any cost or obligation?",
    a: "No. Checking your property is free, and you only move forward if the offer works for you.",
  },
  {
    q: "Do I need to fix or clean anything?",
    a: "No. We buy houses as they are: dated kitchens, roof problems, tenant damage, full of stuff. You leave what you don't want.",
  },
  {
    q: "Why would the offer change later?",
    a: "It won't. We factor in the condition before we make the offer, so there are no deductions after a walkthrough.",
  },
  {
    q: "What areas do you buy in?",
    a: "", // filled below with the market name
  },
];

export default function CheckPage() {
  const brand = buildBrand();
  const market = marketPhrase(brand);
  const faq = FAQ.map((f) =>
    f.a ? f : { ...f, a: `Homes in ${market}. Enter the address and we'll tell you right away if it's in our area.` },
  );

  return (
    <main
      className="v2-light min-h-screen bg-white text-[#0F1D2F]"
      style={{ ["--brand-accent" as any]: brand.accentColor }}
    >
      {/* Header: logo and a tap-to-call number. No second button competing with the form. */}
      <header className="border-b border-[#E8ECF1]">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 md:px-6">
          {brand.logoUrl ? (
            <img
              src={brand.logoUrl}
              alt={brand.companyName}
              width={320}
              height={80}
              className="h-9 w-auto max-w-[55vw] object-contain md:h-12"
            />
          ) : (
            <span className="truncate text-lg font-bold">{brand.companyName}</span>
          )}
          <a
            href={`tel:${brand.phoneHref}`}
            className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1B2A4A]"
            aria-label={`Call ${brand.companyName} at ${brand.phoneDisplay}`}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{brand.phoneDisplay}</span>
          </a>
        </div>
      </header>

      <CheckHero brand={brand} />

      {/* The team, near the top: real people, not stock art. */}
      <section className="border-t border-[#E8ECF1] bg-[#F7F8FA] px-4 py-10 md:px-6 md:py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-xl font-bold md:text-2xl">Who you&apos;ll be talking to</h2>
          <p className="mt-2 text-base leading-relaxed text-[#475569]">
            We&apos;re a local team that buys houses in {market}. When you send your address, one of us looks
            at it and calls you. No call center, no hand-off to a stranger.
          </p>
          <Image
            src="/images/team-photo.jpg"
            alt={`The ${brand.companyName} team`}
            width={1600}
            height={900}
            sizes="(max-width: 768px) 100vw, 720px"
            className="mt-5 h-auto w-full rounded-xl"
          />
        </div>
      </section>

      {/* How it works */}
      <section className="px-4 py-10 md:px-6 md:py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-xl font-bold md:text-2xl">How it works</h2>
          <ol className="mt-5 space-y-5">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1B2A4A] text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-base font-semibold">{s.title}</h3>
                  <p className="mt-0.5 text-base leading-relaxed text-[#475569]">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Selling to us vs listing: stacked rows, readable on a phone without sideways scrolling. */}
      <section className="border-t border-[#E8ECF1] bg-[#F7F8FA] px-4 py-10 md:px-6 md:py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-xl font-bold md:text-2xl">Selling to us vs. listing with an agent</h2>
          <dl className="mt-5 divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-white">
            {COMPARE.map((r) => (
              <div key={r.label} className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-0.5 px-4 py-3">
                <dt className="col-span-2 text-xs font-semibold uppercase tracking-wide text-[#64748B]">{r.label}</dt>
                <dd className="flex items-center gap-1.5 text-base font-semibold text-[#0F1D2F]">
                  <Check className="h-4 w-4 shrink-0 text-[#16a34a]" aria-hidden="true" />
                  {r.us}
                </dd>
                <dd className="text-right text-sm text-[#64748B]">
                  <span className="sr-only">Listing: </span>
                  {r.them}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-xs text-[#64748B]">Left: {brand.companyName}. Right: a typical agent listing.</p>
        </div>
      </section>

      {/* FAQ: native details/summary, no extra JavaScript. */}
      <section className="px-4 py-10 md:px-6 md:py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-xl font-bold md:text-2xl">Questions sellers ask us</h2>
          <div className="mt-4 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
            {faq.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-xl leading-none text-[#64748B] transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-2 text-base leading-relaxed text-[#475569]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Last call to action: same action as the top of the page. */}
      <section id="check-final" className="bg-[#0F1D2F] px-4 py-12 text-center md:px-6">
        <div className="mx-auto max-w-xl">
          <h2 className="text-xl font-bold text-white md:text-2xl">See if we can buy your house</h2>
          <p className="mt-2 text-base text-white/70">Free, no obligation, about two minutes.</p>
          <ScrollToCheckButton className="mt-6 w-full md:w-auto md:px-10" />
        </div>
      </section>

      <footer className="bg-[#0F1D2F] px-4 pb-28 md:pb-8 text-center text-sm text-white/50 md:px-6">
        <div className="mx-auto max-w-3xl border-t border-white/10 pt-6">
          <p>
            {brand.companyName} · <a href={`tel:${brand.phoneHref}`} className="underline-offset-2 hover:underline">{brand.phoneDisplay}</a>
          </p>
          <p className="mt-2">
            <a href={config.privacyPolicyUrl} className="underline-offset-2 hover:underline">Privacy Policy</a>
            {" · "}
            <a href={config.termsUrl} className="underline-offset-2 hover:underline">Terms &amp; Conditions</a>
          </p>
          <p className="mt-2">© {new Date().getFullYear()} {brand.companyName}</p>
        </div>
      </footer>

      <StickyCheckCta />
    </main>
  );
}
