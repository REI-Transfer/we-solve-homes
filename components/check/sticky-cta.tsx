"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

// Kept in sync with components/check/check-hero.tsx (not imported from there, so this
// small file doesn't pull the form into the bundle twice).
const CHECK_CTA = "Check If We Can Buy Your Property";
const CHECK_ANCHOR = "check-start";

function goToCheck() {
  const el = document.getElementById(CHECK_ANCHOR);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  // Put the cursor in the address box if it is still showing (not once the form is open).
  const input = el.querySelector<HTMLInputElement>("input");
  if (input && !input.closest("[data-survey-card]")) setTimeout(() => input.focus({ preventScroll: true }), 450);
}

export function ScrollToCheckButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={goToCheck}
      className={`inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-white px-4 text-[1.05rem] font-bold text-[#0F1D2F] transition-opacity hover:opacity-90 ${className}`}
    >
      {CHECK_CTA}
      <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
    </button>
  );
}

// Phones only: once the address box has scrolled off screen, the same button stays
// at the bottom and takes the seller back to it.
export function StickyCheckCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Hidden while the address box / open form or the last call to action is on screen.
    const els = [CHECK_ANCHOR, "check-final"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target, e.isIntersecting));
      setShow(![...visible.values()].some(Boolean));
    }, { threshold: 0 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#E2E8F0] bg-white/95 px-4 pt-3 backdrop-blur md:hidden transition-transform duration-200 ${
        show ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      aria-hidden={!show}
    >
      <button
        type="button"
        onClick={goToCheck}
        tabIndex={show ? 0 : -1}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[color:var(--brand-accent)] px-4 text-base font-bold text-white"
      >
        {CHECK_CTA}
        <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
      </button>
    </div>
  );
}
