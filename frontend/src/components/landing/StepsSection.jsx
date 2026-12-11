import { useState } from "react";
import iconTipSearch from "../../assets/landing/icon-tip-search.svg";
import iconSearchMap from "../../assets/landing/icon-search-map.svg";
import mapStreets from "../../assets/landing/map-streets.svg";
import iconPinWhite from "../../assets/landing/icon-pin-white.svg";
import iconCafeVisit from "../../assets/landing/icon-cafe-visit.svg";
import iconHomeBrew from "../../assets/landing/icon-home-brew.svg";
import receiptBarcode from "../../assets/landing/receipt-barcode.svg";
import iconTipLog from "../../assets/landing/icon-tip-log.svg";
import iconTipBookmark from "../../assets/landing/icon-tip-bookmark.svg";
import iconTrailPin from "../../assets/landing/icon-trail-pin.svg";
import iconTrailBookmark from "../../assets/landing/icon-trail-bookmark.svg";
import iconBookmarkOutline from "../../assets/landing/icon-bookmark-outline.svg";
import { MAP_PINS, RECEIPT_MODES, SAVED_TRAIL_ITEMS } from "./landingData.js";
import { cn } from "../../lib/cn.js";

function StepsSection() {
  const [activePinId, setActivePinId] = useState("solstice");
  const [logMode, setLogMode] = useState("cafe");
  const [highlightedChip, setHighlightedChip] = useState(null);
  const [trailSaved, setTrailSaved] = useState(() => new Set(SAVED_TRAIL_ITEMS.map((item) => item.id)));

  const activePin = MAP_PINS.find((pin) => pin.id === activePinId) ?? MAP_PINS[0];
  const receipt = RECEIPT_MODES[logMode];
  const receiptTotal = receipt.items.reduce((sum, item) => sum + item.price, 0);
  const savedCount = 6 + trailSaved.size;

  const toggleTrailItem = (id) => {
    setTrailSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section
      id="how-it-works"
      className="w-full scroll-mt-20 border-t border-landing-border bg-surface pb-[64px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[64px] px-5 py-[64px] sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-[4px]">
            <p className="font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.6px] uppercase text-landing-amber">
              STEP-BY-STEP GUIDE
            </p>
            <h2 className="font-landing-display text-[32px] leading-[1.15] font-bold tracking-[-0.5px] text-primary sm:text-[40px] sm:leading-[46px]">
              Three steps to remember every cup
            </h2>
          </div>

          <p className="max-w-[384px] font-landing-sans text-[16px] leading-[24px] font-normal text-landing-body">
            Follow this visual walkthrough to find nearby cafés, record what you ordered, and keep your favorite spots
            organized.
          </p>
        </div>

        {/* Step 01: Search & Explore Map */}
        <div
          id="explore-map"
          className="grid scroll-mt-24 grid-cols-1 items-center gap-[32px] lg:grid-cols-12"
        >
          <div className="flex flex-col items-start gap-[16px] lg:col-span-5">
            <div className="flex items-center gap-[8px]">
              <span className="rounded-full border border-landing-border bg-landing-blush px-[13px] py-[5px] font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] text-landing-amber">
                STEP 01
              </span>
              <span className="font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] text-landing-body">
                Search &amp; Explore
              </span>
            </div>

            <h3 className="font-landing-display text-[28px] leading-[1.2] font-bold tracking-[-0.25px] text-primary sm:text-[32px] sm:leading-[38px]">
              Search cafés by
              <br />
              name, street, or area
            </h3>

            <p className="font-landing-sans text-[16px] leading-[24px] font-normal text-landing-body">
              Type a neighborhood, café name, or drink craving into the search bar—or pan across the interactive Explore
              map to spot pinned roasters near you.
            </p>

            <div className="flex w-full items-center gap-[8px] rounded-[4px] border border-landing-border bg-landing-blush px-[17px] py-[9px]">
              <img src={iconTipSearch} alt="" width={16} height={16} className="block shrink-0" />
              <p className="font-landing-sans text-[14px] leading-[20px] font-normal text-landing-ink">
                Tap any map pin to preview ratings and address.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-[16px] rounded-[12px] border border-landing-border bg-base-100 p-[17px] lg:col-span-7">
            <div className="flex w-full items-center justify-between gap-3 rounded-full border border-landing-border bg-surface px-[17px] py-[9px]">
              <div className="flex min-w-0 items-center gap-[8px]">
                <img src={iconSearchMap} alt="" width={16} height={16} className="block shrink-0" />
                <span className="truncate font-landing-sans text-[14px] leading-[20px] font-normal text-landing-ink">
                  Tala, North Caloocan
                </span>
              </div>
              <span className="shrink-0 rounded-full bg-landing-blush px-[10px] py-[2px] font-landing-mono text-[12px] leading-[16px] font-medium text-landing-amber">
                3 cafés found
              </span>
            </div>

            <div className="relative h-[256px] w-full overflow-hidden rounded-[4px] border border-landing-border bg-landing-blush">
              <img
                src={mapStreets}
                alt=""
                width={660}
                height={254}
                className="pointer-events-none absolute inset-0 block size-full object-cover"
              />

              {MAP_PINS.map((pin) => {
                const selected = pin.id === activePin.id;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => setActivePinId(pin.id)}
                    aria-pressed={selected}
                    className={cn(
                      "absolute inline-flex items-center gap-[4px] rounded-full border border-base-100 px-[13px] py-[5px] font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] whitespace-nowrap text-white transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                      pin.positionClass,
                      selected ? "z-20 bg-landing-amber shadow-soft" : "z-10 bg-landing-slate",
                    )}
                  >
                    <img src={iconPinWhite} alt="" width={14} height={14} className="block shrink-0" />
                    <span>{pin.label}</span>
                  </button>
                );
              })}

              <div className="absolute bottom-[12px] left-[12px] z-20 inline-flex items-center gap-[8px] rounded-[4px] border border-landing-border bg-surface px-[17px] py-[9px]">
                <span className="size-[10px] shrink-0 rounded-full bg-landing-amber" aria-hidden="true" />
                <div>
                  <p className="font-landing-sans text-[14px] leading-[20px] font-bold tracking-[0.25px] text-landing-ink">
                    {activePin.name}
                  </p>
                  <p className="font-landing-mono text-[12px] leading-[16px] font-medium text-landing-body">
                    {activePin.meta}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 02: Interactive Visit Logger & Thermal Receipt */}
        <div
          id="visit-log"
          className="grid scroll-mt-24 grid-cols-1 items-center gap-[32px] lg:grid-cols-12"
        >
          <div className="order-2 grid grid-cols-1 items-start gap-[16px] rounded-[12px] border border-landing-border bg-base-100 p-[20px] sm:grid-cols-12 sm:p-[25px] lg:order-1 lg:col-span-7">
            {/* Logger Controls */}
            <div className="flex flex-col gap-[32px] sm:col-span-6 sm:gap-[46px]">
              <div className="flex flex-col gap-[8px]">
                <p className="font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] uppercase text-landing-body">
                  WHAT ARE YOU LOGGING?
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setLogMode("cafe");
                    setHighlightedChip(null);
                  }}
                  aria-pressed={logMode === "cafe"}
                  className={cn(
                    "flex w-full items-center gap-[8px] rounded-[4px] px-[9px] py-[8px] text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-amber",
                    logMode === "cafe"
                      ? "bg-primary text-base-100"
                      : "border border-landing-border bg-surface text-landing-ink hover:bg-landing-blush",
                  )}
                >
                  <img
                    src={iconCafeVisit}
                    alt=""
                    width={16}
                    height={16}
                    className={cn("block shrink-0", logMode !== "cafe" && "brightness-0")}
                  />
                  <div>
                    <p
                      className={cn(
                        "font-landing-sans text-[14px] leading-[20px] font-bold tracking-[0.25px]",
                        logMode === "cafe" ? "text-base-100" : "text-landing-ink",
                      )}
                    >
                      Café Visit
                    </p>
                    <p
                      className={cn(
                        "font-landing-sans text-[14px] leading-[20px] font-normal",
                        logMode === "cafe" ? "text-landing-blush-soft" : "text-landing-body",
                      )}
                    >
                      Dine-in or takeaway
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setLogMode("home");
                    setHighlightedChip(null);
                  }}
                  aria-pressed={logMode === "home"}
                  className={cn(
                    "flex w-full items-center gap-[8px] rounded-[4px] px-[9px] py-[8px] text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-amber",
                    logMode === "home"
                      ? "bg-primary text-base-100"
                      : "border border-landing-border bg-surface text-landing-ink hover:bg-landing-blush",
                  )}
                >
                  <img
                    src={iconHomeBrew}
                    alt=""
                    width={16}
                    height={16}
                    className={cn("block shrink-0", logMode === "home" && "brightness-0 invert")}
                  />
                  <div>
                    <p
                      className={cn(
                        "font-landing-sans text-[14px] leading-[20px] font-bold tracking-[0.25px]",
                        logMode === "home" ? "text-base-100" : "text-landing-ink",
                      )}
                    >
                      Home Brew
                    </p>
                    <p
                      className={cn(
                        "font-landing-sans text-[14px] leading-[20px] font-normal",
                        logMode === "home" ? "text-landing-blush-soft" : "text-landing-body",
                      )}
                    >
                      Beans &amp; recipe
                    </p>
                  </div>
                </button>
              </div>

              <div className="flex flex-col gap-[4px]">
                <p className="font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] uppercase text-landing-body">
                  ORDER ITEMS &amp; RATING
                </p>
                <div className="flex flex-wrap gap-[4px]">
                  {receipt.chips.map((chip) => {
                    const active = highlightedChip === chip;
                    return (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setHighlightedChip((prev) => (prev === chip ? null : chip))}
                        aria-pressed={active}
                        className={cn(
                          "rounded-full border px-[11px] py-[5px] font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-amber",
                          active
                            ? "border-landing-amber bg-landing-blush text-landing-amber"
                            : "border-landing-border bg-surface text-landing-ink hover:bg-landing-blush",
                        )}
                      >
                        {chip}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Thermal Paper Receipt */}
            <div className="flex flex-col gap-[8px] rounded-[4px] border border-landing-border bg-surface p-[17px] sm:col-span-6">
              <div className="flex flex-col items-center border-b border-dashed border-landing-border pb-[9px] text-center">
                <p className="font-landing-sans text-[16px] leading-[22px] font-bold uppercase text-primary">
                  {receipt.title}
                </p>
                <p className="font-landing-mono text-[12px] leading-[16px] font-medium text-landing-body">
                  {receipt.meta}
                </p>
              </div>

              <div className="flex flex-col gap-[4px]">
                {receipt.items.map((item) => {
                  const isHighlighted = highlightedChip && item.chip === highlightedChip;
                  return (
                    <div
                      key={item.id}
                      className={cn(
                        "flex items-center justify-between gap-2 rounded-[2px] font-landing-mono text-[12px] leading-[16px] font-medium text-landing-ink transition-colors",
                        isHighlighted && "bg-landing-blush text-landing-amber",
                      )}
                    >
                      <span>{item.label}</span>
                      <span>₱{item.price}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between border-t border-dashed border-landing-border pt-[9px] font-landing-mono text-[14px] leading-[20px] font-medium text-primary">
                <span>TOTAL</span>
                <span>₱{receiptTotal}</span>
              </div>

              <div className="flex flex-col items-center gap-[4px] pt-[4px]">
                <p className="font-landing-mono text-[12px] leading-[16px] font-medium uppercase text-landing-amber">
                  LOGGED TO BREWED
                </p>
                <img src={receiptBarcode} alt="" width={160} height={24} className="block shrink-0" />
              </div>
            </div>
          </div>

          <div className="order-1 flex flex-col items-start gap-[16px] lg:order-2 lg:col-span-5 lg:pl-[24px]">
            <div className="flex items-center gap-[8px]">
              <span className="rounded-full border border-landing-border bg-landing-blush px-[13px] py-[5px] font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] text-landing-amber">
                STEP 02
              </span>
              <span className="font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] text-landing-body">
                Under 30 seconds
              </span>
            </div>

            <h3 className="font-landing-display text-[28px] leading-[1.2] font-bold tracking-[-0.25px] text-primary sm:text-[32px] sm:leading-[38px]">
              Log your order, rating,
              <br />
              and a quick note
            </h3>

            <p className="font-landing-sans text-[16px] leading-[24px] font-normal text-landing-body">
              Record your drink, pastries, and five-bean score while your espresso is still warm—plus quick impressions
              on seating, outlets, or roast profile.
            </p>

            <div className="flex w-full items-center gap-[8px] rounded-[4px] border border-landing-border bg-landing-blush px-[17px] py-[9px]">
              <img src={iconTipLog} alt="" width={14.86} height={16} className="block shrink-0" />
              <p className="font-landing-sans text-[14px] leading-[20px] font-normal text-landing-ink">
                Add order tags so you never forget what you ordered last time.
              </p>
            </div>
          </div>
        </div>

        {/* Step 03: Saved Trail */}
        <div className="grid grid-cols-1 items-center gap-[32px] lg:grid-cols-12">
          <div className="flex flex-col items-start gap-[16px] lg:col-span-5">
            <div className="flex items-center gap-[8px]">
              <span className="rounded-full border border-landing-border bg-landing-blush px-[13px] py-[5px] font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] text-landing-amber">
                STEP 03
              </span>
              <span className="font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] text-landing-body">
                Personal archive
              </span>
            </div>

            <h3 className="font-landing-display text-[28px] leading-[1.2] font-bold tracking-[-0.25px] text-primary sm:text-[32px] sm:leading-[38px]">
              Bookmark favorites
              <br />
              and revisit your trail
            </h3>

            <p className="font-landing-sans text-[16px] leading-[24px] font-normal text-landing-body">
              Keep a curated wishlist of must-try cafés alongside your visit history, neatly grouped by neighborhood for
              your next morning walk.
            </p>

            <div className="flex w-full items-center gap-[8px] rounded-[4px] border border-landing-border bg-landing-blush px-[17px] py-[9px]">
              <img src={iconTipBookmark} alt="" width={16} height={16} className="block shrink-0" />
              <p className="font-landing-sans text-[14px] leading-[20px] font-normal text-landing-ink">
                One-tap bookmarks save spots to your profile instantly.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-[16px] rounded-[12px] border border-landing-border bg-base-100 p-[20px] sm:p-[25px] lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-landing-sans text-[18px] leading-[24px] font-bold text-primary">
                Margot&apos;s Saved Trail
              </h4>
              <span className="font-landing-mono text-[12px] leading-[16px] font-medium text-landing-amber">
                {savedCount} {savedCount === 1 ? "café" : "cafés"} saved
              </span>
            </div>

            <div className="flex flex-col gap-[8px]">
              {SAVED_TRAIL_ITEMS.map((item) => {
                const isSaved = trailSaved.has(item.id);
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-[4px] border border-landing-border bg-surface p-[17px]"
                  >
                    <div className="flex min-w-0 items-center gap-[8px]">
                      <span className="flex size-[36px] shrink-0 items-center justify-center rounded-[4px] border border-landing-border bg-landing-blush p-px">
                        <img src={iconTrailPin} alt="" width={16} height={16} className="block shrink-0" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-landing-sans text-[16px] leading-[22px] font-bold text-landing-ink">
                          {item.name}
                        </p>
                        <p className="truncate font-landing-sans text-[14px] leading-[20px] font-normal text-landing-body">
                          {item.meta}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleTrailItem(item.id)}
                      aria-pressed={isSaved}
                      aria-label={`${isSaved ? "Remove" : "Save"} ${item.name} in saved trail`}
                      className={cn(
                        "flex size-[32px] shrink-0 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-amber",
                        isSaved
                          ? "bg-landing-amber"
                          : "border border-landing-border bg-base-100 hover:bg-landing-blush",
                      )}
                    >
                      <img
                        src={isSaved ? iconTrailBookmark : iconBookmarkOutline}
                        alt=""
                        width={16}
                        height={16}
                        className="block shrink-0"
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StepsSection;
