import { useState } from "react";
import { Bookmark, Globe, Lock, MapPin, Search } from "lucide-react";
import BeanRating from "../ui/BeanRating.jsx";
import CoffeeBean from "../ui/CoffeeBean.jsx";
import SectionLabel from "../ui/SectionLabel.jsx";
import LogTypePicker from "../log/LogTypePicker.jsx";
import { LOG_PREVIEW_ENTRIES, MAP_PINS, SAVED_TRAIL_ITEMS } from "./landingData.js";
import { cn } from "../../lib/cn.js";

function StepsSection() {
  const [activePinId, setActivePinId] = useState("solstice");
  const [logType, setLogType] = useState("review");
  const [previewRating, setPreviewRating] = useState(5);
  const [trailSaved, setTrailSaved] = useState(() => new Set(SAVED_TRAIL_ITEMS.map((item) => item.id)));

  const activePin = MAP_PINS.find((pin) => pin.id === activePinId) ?? MAP_PINS[0];
  const entry = LOG_PREVIEW_ENTRIES[logType];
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
      className="w-full scroll-mt-20 border-y border-base-300 bg-surface py-16 md:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-16 px-5 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-col gap-1.5">
            <SectionLabel as="p">Step-by-step guide</SectionLabel>
            <h2 className="font-display text-[30px] leading-tight font-medium text-primary sm:text-[36px]">
              Three steps to remember every cup
            </h2>
          </div>

          <p className="max-w-sm text-[15px] leading-relaxed text-secondary">
            Explore nearby cafés on the map, log your order and bean rating in seconds, and keep your favorite spots
            organized in one place.
          </p>
        </div>

        {/* Step 01: Search & Explore Map */}
        <div
          id="explore-map"
          className="grid scroll-mt-24 grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
        >
          <div className="flex flex-col items-start gap-4 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold tracking-[0.06em] text-accent uppercase">
                Step 01
              </span>
              <span className="text-[13px] font-medium text-secondary">Search &amp; Explore</span>
            </div>

            <h3 className="font-display text-[28px] leading-tight font-medium text-primary sm:text-[32px]">
              Search cafés by name, street, or area
            </h3>

            <p className="text-[15px] leading-relaxed text-secondary">
              Filter by neighborhood, café name, or vibe—or pan across the interactive Explore map to spot pinned
              roasters around you.
            </p>

            <div className="flex w-full items-center gap-2.5 rounded-box border border-base-300 bg-accent-soft/70 px-4 py-2.5 text-sm text-base-content">
              <MapPin size={16} className="shrink-0 text-accent" aria-hidden="true" />
              <span>Tap any map pin to preview ratings and location details.</span>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-3xl border border-base-300 bg-base-100 p-5 shadow-soft lg:col-span-7">
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-base-300 bg-surface px-4 py-2.5">
              <div className="flex min-w-0 items-center gap-2 text-sm text-base-content">
                <Search size={15} className="shrink-0 text-secondary" aria-hidden="true" />
                <span className="truncate">Tala, North Caloocan</span>
              </div>
              <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">
                3 cafés pinned
              </span>
            </div>

            <div className="relative h-[260px] w-full overflow-hidden rounded-2xl border border-base-300 bg-base-200/75">
              {/* Subtle warm street grid matching Brewed paper tokens */}
              <svg
                aria-hidden="true"
                viewBox="0 0 640 260"
                className="pointer-events-none absolute inset-0 size-full object-cover"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 70 L640 120 M0 180 L640 155 M140 0 L195 260 M390 0 L345 260 M530 0 L560 260"
                  stroke="#fbf9f5"
                  strokeWidth="12"
                  fill="none"
                />
                <path
                  d="M0 70 L640 120 M0 180 L640 155 M140 0 L195 260 M390 0 L345 260"
                  stroke="#e8e2d9"
                  strokeWidth="1.5"
                  fill="none"
                />
              </svg>

              {MAP_PINS.map((pin) => {
                const selected = pin.id === activePin.id;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => setActivePinId(pin.id)}
                    aria-pressed={selected}
                    className={cn(
                      "absolute inline-flex items-center gap-1.5 rounded-full border-2 border-white px-3 py-1 text-xs font-semibold whitespace-nowrap shadow-soft transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                      pin.positionClass,
                      selected
                        ? "z-20 bg-accent text-accent-content"
                        : "z-10 bg-primary text-primary-content",
                    )}
                  >
                    <MapPin size={12} aria-hidden="true" />
                    <span>{pin.label}</span>
                  </button>
                );
              })}

              <div className="absolute right-3 bottom-3 left-3 z-20 flex items-center justify-between gap-3 rounded-2xl border border-base-300 bg-surface px-4 py-3 shadow-soft sm:right-auto">
                <div className="min-w-0">
                  <p className="truncate font-display text-[15px] font-semibold text-primary">{activePin.name}</p>
                  <p className="truncate text-xs text-secondary">
                    {activePin.area} · {activePin.distance}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <BeanRating value={activePin.rating} size={12} />
                  <span className="text-xs font-semibold tabular-nums text-primary">
                    {activePin.rating.toFixed(1)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 02: Log a Visit (reuses real LogTypePicker & BeanRating) */}
        <div
          id="visit-log"
          className="grid scroll-mt-24 grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
        >
          <div className="order-2 flex flex-col gap-4 rounded-3xl border border-base-300 bg-base-100 p-5 shadow-soft lg:order-1 lg:col-span-7">
            <div className="flex flex-col gap-2">
              <SectionLabel as="p" className="text-[12px]">
                What are you logging?
              </SectionLabel>
              <LogTypePicker value={logType} onChange={setLogType} />
            </div>

            {/* Live Visit Entry Card matching ReviewCard */}
            <div className="flex flex-col gap-3 rounded-box border border-base-300 bg-surface p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-display text-[16px] font-semibold text-primary">{entry.cafeName}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-secondary">
                    {logType === "review" ? <Globe size={12} className="text-accent" /> : <Lock size={12} className="text-secondary" />}
                    <span>{entry.date}</span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <BeanRating
                    value={previewRating}
                    onChange={setPreviewRating}
                    size={14}
                    label="Preview overall rating"
                  />
                  <span className="text-xs font-semibold tabular-nums text-primary">{previewRating}.0</span>
                </div>
              </div>

              <p className="text-[14px] leading-relaxed text-base-content">{entry.note}</p>

              <ul className="flex flex-wrap gap-2">
                {entry.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center gap-2 rounded-full bg-base-200 px-3 py-1 text-xs font-medium text-base-content"
                  >
                    <span>{item.name}</span>
                    <BeanRating value={item.rating} size={10} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="order-1 flex flex-col items-start gap-4 lg:order-2 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold tracking-[0.06em] text-accent uppercase">
                Step 02
              </span>
              <span className="text-[13px] font-medium text-secondary">Under 30 seconds</span>
            </div>

            <h3 className="font-display text-[28px] leading-tight font-medium text-primary sm:text-[32px]">
              Publish a review or keep a private diary
            </h3>

            <p className="text-[15px] leading-relaxed text-secondary">
              Record your drinks, pastries, and five-bean score while your espresso is still warm—share reviews with the
              community or keep personal tasting notes private.
            </p>

            <div className="flex w-full items-center gap-2.5 rounded-box border border-base-300 bg-accent-soft/70 px-4 py-2.5 text-sm text-base-content">
              <CoffeeBean size={15} className="shrink-0 text-accent" />
              <span>Rate both the café and each drink or pastry you ordered.</span>
            </div>
          </div>
        </div>

        {/* Step 03: Saved Cafés & Trail (matches CompactCafeRow + BookmarkBtn) */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col items-start gap-4 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold tracking-[0.06em] text-accent uppercase">
                Step 03
              </span>
              <span className="text-[13px] font-medium text-secondary">Personal archive</span>
            </div>

            <h3 className="font-display text-[28px] leading-tight font-medium text-primary sm:text-[32px]">
              Bookmark favorites and revisit your trail
            </h3>

            <p className="text-[15px] leading-relaxed text-secondary">
              Keep a curated wishlist of must-try cafés alongside your visited spots and full review history—all neatly
              organized on your Brewed profile.
            </p>

            <div className="flex w-full items-center gap-2.5 rounded-box border border-base-300 bg-accent-soft/70 px-4 py-2.5 text-sm text-base-content">
              <Bookmark size={16} className="shrink-0 text-accent" aria-hidden="true" />
              <span>One-tap bookmarks save cafés to your Favorites tab instantly.</span>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-3xl border border-base-300 bg-base-100 p-5 shadow-soft lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-display text-lg font-medium text-primary">Margot&apos;s Saved Cafés</h4>
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent tabular-nums">
                {savedCount} {savedCount === 1 ? "café" : "cafés"} saved
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {SAVED_TRAIL_ITEMS.map((item) => {
                const isSaved = trailSaved.has(item.id);
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-box border border-base-300 bg-surface p-3 transition-colors hover:bg-base-200/40"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-base-200 text-primary">
                        <CoffeeBean size={18} filled={false} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-display text-[15px] font-semibold text-primary">{item.name}</p>
                        <p className="flex items-center gap-1 text-[13px] text-secondary">
                          <MapPin size={12} className="shrink-0" aria-hidden="true" />
                          <span className="truncate">{item.area}</span>
                        </p>
                        <BeanRating value={item.rating} size={11} className="mt-1" />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleTrailItem(item.id)}
                      aria-pressed={isSaved}
                      aria-label={`${isSaved ? "Remove" : "Save"} ${item.name} in saved trail`}
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                        isSaved
                          ? "bg-accent text-accent-content"
                          : "bg-neutral-100 text-base-content hover:bg-base-300",
                      )}
                    >
                      <Bookmark size={14} fill={isSaved ? "currentColor" : "none"} />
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
