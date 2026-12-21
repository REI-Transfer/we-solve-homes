"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { SurveyCard } from "@/components/v2/survey-card";
import { AddressAutocomplete, type AddressAutocompleteHandle, type AddressDetails } from "@/components/survey/address-autocomplete";
import { isWithinServiceArea } from "@/lib/service-area";
import { marketPhrase, type Brand } from "@/lib/brand";

export const CHECK_CTA = "Check If We Can Buy Your Property";
export const CHECK_ANCHOR = "check-start";

// The first screen on a phone: headline, the address box and one button. The seller
// form opens in place (no pop-up) and is the same form "/" uses, starting at the
// listed question once the address is in.
export function CheckHero({ brand }: { brand: Brand }) {
  const [showSurvey, setShowSurvey] = useState(false);
  const [address, setAddress] = useState("");
  const [addressVerified, setAddressVerified] = useState(false);
  const [outsideArea, setOutsideArea] = useState(false);
  const [details, setDetails] = useState<AddressDetails | undefined>();
  const addressRef = useRef<AddressAutocompleteHandle>(null);
  const startRef = useRef<HTMLDivElement>(null);

  const handleSelect = (addr: string, d: AddressDetails) => {
    // Same env-driven service-area gate as the "/" hero.
    if (isWithinServiceArea(d.lat, d.lng)) {
      setAddress(addr);
      setDetails(d);
      setAddressVerified(true);
      setOutsideArea(false);
      setShowSurvey(true);
    } else {
      setAddressVerified(false);
      setOutsideArea(true);
    }
  };

  // Button and Enter/Go: a typed address that wasn't picked from the list is looked
  // up and sent through handleSelect, same as tapping a suggestion.
  const handleCheck = () => {
    if (addressVerified) setShowSurvey(true);
    else addressRef.current?.resolveTyped();
  };

  // When the form opens, bring its top into view (the phone keyboard has just closed).
  useEffect(() => {
    if (showSurvey) startRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [showSurvey]);

  return (
    <section id="hero" className="px-4 pt-6 pb-8 md:px-6 md:pt-12 md:pb-14">
      <div className="mx-auto max-w-2xl">
        {!showSurvey && (
          <>
            <p className="text-sm font-semibold text-[color:var(--brand-accent)]">
              Local cash buyer in {marketPhrase(brand)}
            </p>
            <h1 className="mt-1 text-[1.75rem] font-extrabold leading-[1.15] tracking-tight md:text-5xl">
              Sell your house as-is, for cash.
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#475569] md:text-lg">
              Enter the address and answer a few quick questions. If it&apos;s a fit, you get a fair cash offer
              within 24 hours, and the number doesn&apos;t change.
            </p>
          </>
        )}

        <div id={CHECK_ANCHOR} ref={startRef} className="mt-5 scroll-mt-4">
          {!showSurvey ? (
            <div className="flex flex-col gap-3">
              <AddressAutocomplete
                ref={addressRef}
                onSubmit={handleCheck}
                value={address}
                onChange={(a) => {
                  setAddress(a);
                  setAddressVerified(false);
                  setOutsideArea(false);
                }}
                onSelect={handleSelect}
                placeholder="Property address"
                className="[&_input]:h-14 [&_input]:rounded-xl [&_input]:border-[#94A3B8] [&_input]:bg-white [&_input]:text-lg [&_input]:shadow-sm"
              />
              <button
                type="button"
                onClick={handleCheck}
                className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[color:var(--brand-accent)] px-4 text-[1.05rem] font-bold text-white shadow-sm transition-opacity hover:opacity-90 md:text-lg"
              >
                {CHECK_CTA}
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </button>
              {outsideArea && (
                <p className="text-sm font-medium text-[#dc2626]" role="alert">
                  That address is outside the area we buy in. Please enter a property in {marketPhrase(brand)}.
                </p>
              )}
              <p className="text-sm text-[#64748B]">
                Free, no obligation. No repairs, no fees or commissions, and you pick the closing date.
              </p>
            </div>
          ) : (
            <SurveyCard initialAddress={address} initialDetails={details} brand={brand} />
          )}
        </div>
      </div>
    </section>
  );
}
