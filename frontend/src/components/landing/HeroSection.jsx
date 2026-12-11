import { useState } from "react";
import { Bookmark, MapPin, Search } from "lucide-react";
import Avatar from "../ui/Avatar.jsx";
import Button from "../ui/Button.jsx";
import CoffeeBean from "../ui/CoffeeBean.jsx";
import SectionLabel from "../ui/SectionLabel.jsx";
import { HERO_VISIT_LOGS } from "./landingData.js";
import { cn } from "../../lib/cn.js";

function HeroSection({ searchInput, onSearchInputChange, onSearchSubmit, savedIds, onToggleSave }) {
  const [deck, setDeck] = useState({ index: 0, direction: "right", swapCount: 0 });
  const [bookmarkPopKey, setBookmarkPopKey] = useState(0);

  const frontIndex = deck.index;
  const frontLog = HERO_VISIT_LOGS[frontIndex];
  const backLeftIndex = (frontIndex + 1) % HERO_VISIT_LOGS.length;
  const backRightIndex = (frontIndex + 2) % HERO_VISIT_LOGS.length;
  const backLeftLog = HERO_VISIT_LOGS[backLeftIndex];
  const backRightLog = HERO_VISIT_LOGS[backRightIndex];
  const isFrontSaved = savedIds.has(frontLog.id);

  const bringToFront = (nextIndex, direction) => {
    setDeck((prev) => ({
      index: nextIndex,
      direction,
      swapCount: prev.swapCount + 1,
    }));
  };

  const handleFrontCardClick = (e) => {
    // Do not cycle cards when clicking nested links or buttons (e.g. Bookmark / View café).
    if (e.target.closest("a, button")) return;
    bringToFront(backRightIndex, "right");
  };

  const handleBookmarkClick = () => {
    setBookmarkPopKey((k) => k + 1);
    onToggleSave(frontLog.id);
  };

  const frontAnimationClass =
    deck.swapCount > 0
      ? deck.direction === "left"
        ? "hero-card-from-left"
        : "hero-card-from-right"
      : "";

  return (
    <section
      id="discover"
      className="page-enter mx-auto grid w-full max-w-[1160px] scroll-mt-24 grid-cols-1 items-center gap-10 px-5 pt-10 pb-16 md:px-10 lg:grid-cols-12 lg:gap-12 lg:pt-14 lg:pb-20"
    >
      {/* Left Copy + Search (aligned with AuthLayout & HomePage) */}
      <div className="flex flex-col items-start gap-6 lg:col-span-6">
        <SectionLabel as="p">Your personal café diary</SectionLabel>

        <h1 className="font-display text-[42px] leading-[1.08] font-medium tracking-tight text-primary sm:text-[56px]">
          Every cup <em className="italic text-accent">deserves</em>
          <br />
          to be remembered.
        </h1>

        <p className="max-w-lg text-[17px] leading-relaxed text-secondary">
          Brewed is your personal café diary. Discover extraordinary cafés on an interactive map, log every visit, and
          track a lifetime of coffee memories.
        </p>

        <form
          onSubmit={onSearchSubmit}
          role="search"
          aria-label="Inline café search"
          className="flex h-14 w-full max-w-[496px] items-center gap-2 rounded-2xl border border-base-300 bg-surface py-1.5 pr-2 pl-4 shadow-soft transition-colors focus-within:border-accent/60"
        >
          <Search size={18} className="shrink-0 text-secondary" aria-hidden="true" />
          <input
            type="search"
            value={searchInput}
            onChange={(e) => onSearchInputChange(e.target.value)}
            placeholder="Search cafés by name, area, or type…"
            aria-label="Search cafés by name, area, or type"
            className="min-w-0 flex-1 bg-transparent px-1 text-[15px] text-base-content placeholder:text-muted focus:outline-none"
          />
          <Button type="submit" size="sm" shape="pill" className="h-10 px-4 text-[13px]">
            Find cafés
          </Button>
        </form>
      </div>

      {/* Right: Fanned Recent Visit Log Stack */}
      <div className="flex flex-col items-center gap-4 lg:col-span-6">
        <div className="relative flex min-h-[480px] w-full items-center justify-center py-6 sm:min-h-[520px]">
          {/* Back Left Tilted Card */}
          <button
            key={`left-${backLeftLog.id}-${deck.swapCount}`}
            type="button"
            onClick={() => bringToFront(backLeftIndex, "left")}
            aria-label={`Bring ${backLeftLog.cafeName} visit log to front`}
            className={cn(
              "absolute top-8 left-0 hidden h-[280px] w-[216px] -rotate-6 cursor-pointer flex-col items-start justify-between rounded-3xl border border-base-300 bg-base-200/95 p-5 text-left shadow-soft transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:-rotate-8 hover:border-accent/40 hover:shadow-float active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:flex",
              deck.swapCount > 0 && "hero-card-back-left",
            )}
          >
            <div className="w-full">
              <span
                aria-hidden="true"
                className="inline-flex items-center rounded-full border border-base-300/70 bg-surface/80 px-2.5 py-1"
              >
                <span className="h-1.5 w-10 rounded-full bg-primary/12" />
              </span>
              <p className="mt-2 font-display text-[17px] leading-snug font-semibold text-primary">
                {backLeftLog.shortName}
              </p>
              <span
                aria-hidden="true"
                className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-base-300/70 bg-accent-soft/80 px-2.5 py-1.5"
              >
                <span className="h-1.5 w-12 rounded-full bg-primary/12" />
                <span className="h-1.5 w-4 rounded-full bg-accent/25" />
              </span>
            </div>
            <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-accent">
              {backLeftLog.highlightOrder}
            </span>
          </button>

          {/* Back Right Tilted Card */}
          <button
            key={`right-${backRightLog.id}-${deck.swapCount}`}
            type="button"
            onClick={() => bringToFront(backRightIndex, "right")}
            aria-label={`Bring ${backRightLog.cafeName} visit log to front`}
            className={cn(
              "absolute top-12 right-0 hidden h-[280px] w-[216px] rotate-6 cursor-pointer flex-col items-end justify-between rounded-3xl border border-base-300 bg-base-200/95 p-5 text-right shadow-soft transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:rotate-8 hover:border-accent/40 hover:shadow-float active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:flex",
              deck.swapCount > 0 && "hero-card-back-right",
            )}
          >
            <div className="flex w-full flex-col items-end">
              <span
                aria-hidden="true"
                className="inline-flex items-center rounded-full border border-base-300/70 bg-surface/80 px-2.5 py-1"
              >
                <span className="h-1.5 w-10 rounded-full bg-primary/12" />
              </span>
              <p className="mt-2 font-display text-[17px] leading-snug font-semibold text-primary">
                {backRightLog.shortName}
              </p>
              <span
                aria-hidden="true"
                className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-base-300/70 bg-accent-soft/80 px-2.5 py-1.5"
              >
                <span className="h-1.5 w-12 rounded-full bg-primary/12" />
                <span className="h-1.5 w-4 rounded-full bg-accent/25" />
              </span>
            </div>
            <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-secondary">
              {backRightLog.highlightOrder}
            </span>
          </button>

          {/* Front Elevated Visit Log Card */}
          <article
            key={`front-${frontLog.id}-${deck.swapCount}`}
            onClick={handleFrontCardClick}
            data-animation={frontAnimationClass || "idle"}
            className={cn(
              "relative z-10 flex w-full max-w-[432px] cursor-pointer flex-col gap-4 rounded-3xl border border-base-300 bg-surface p-5 shadow-float transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 active:scale-[0.99] motion-reduce:transform-none",
              frontAnimationClass,
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-accent-soft px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-accent uppercase">
                Recent Visit Log
              </span>
              <span
                aria-hidden="true"
                className="inline-flex items-center rounded-full border border-base-300/70 bg-base-200/85 px-3 py-1.5"
              >
                <span className="h-2 w-20 rounded-full bg-primary/12" />
              </span>
            </div>

            {/* Café visual header matching PopularCafeCarousel's espresso roast fallback */}
            <div className="relative h-40 w-full overflow-hidden rounded-2xl bg-primary text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_25%,#9b6043_0%,#4b3025_42%,#2b1e1a_80%)]"
              >
                <div className="absolute -top-12 -right-8 size-48 rounded-full border border-white/10 bg-white/5" />
                <CoffeeBean size={112} filled={false} className="absolute top-6 right-8 -rotate-25 text-[#edc5a3]/30" />
                <CoffeeBean size={56} filled={false} className="absolute right-28 bottom-2 rotate-12 text-[#edc5a3]/15" />
              </div>
              <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-base-100/95 px-3 py-1 text-xs font-medium text-primary shadow-soft">
                <MapPin size={12} className="shrink-0 text-accent" aria-hidden="true" />
                <span>{frontLog.area}</span>
              </div>
              <button
                key={`bookmark-${bookmarkPopKey}`}
                type="button"
                onClick={handleBookmarkClick}
                aria-pressed={isFrontSaved}
                aria-label={`${isFrontSaved ? "Remove bookmark for" : "Bookmark"} ${frontLog.cafeName}`}
                className={cn(
                  "absolute right-3 bottom-3 grid size-8 place-items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                  bookmarkPopKey > 0 && "bookmark-pop",
                  isFrontSaved
                    ? "bg-accent text-accent-content"
                    : "bg-white/25 text-white backdrop-blur hover:bg-white/35",
                )}
              >
                <Bookmark size={14} fill={isFrontSaved ? "currentColor" : "none"} />
              </button>
            </div>

            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="truncate font-display text-xl font-semibold text-primary">{frontLog.cafeName}</h2>
                <p className="text-[13px] text-secondary">{frontLog.subtitle}</p>
              </div>
              <div
                aria-hidden="true"
                className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-base-300/70 bg-accent-soft/80 px-2.5 py-1.5"
              >
                <span className="h-2 w-14 rounded-full bg-primary/12" />
                <span className="h-2 w-5 rounded-full bg-accent/25" />
              </div>
            </div>

            <ul className="flex flex-wrap gap-2">
              {frontLog.orders.map((order) => (
                <li
                  key={order.name}
                  className="flex items-center gap-2 rounded-full bg-base-200 px-3 py-1 text-[13px] text-base-content"
                >
                  <span>{order.name}</span>
                  <span aria-hidden="true" className="h-1.5 w-8 rounded-full bg-primary/12" />
                </li>
              ))}
            </ul>

            <div
              aria-hidden="true"
              className="flex flex-col gap-2 rounded-box border border-base-300/80 bg-accent-soft/75 px-3.5 py-3"
            >
              <span className="h-2.5 w-11/12 rounded-full bg-primary/12" />
              <span className="h-2.5 w-4/5 rounded-full bg-primary/10" />
              <span className="h-2.5 w-3/5 rounded-full bg-primary/8" />
            </div>

            <div className="flex items-center justify-between border-t border-base-300 pt-3">
              <div className="flex items-center gap-2.5">
                <Avatar name={frontLog.authorName} size="sm" tone="accent" />
                <div>
                  <p className="text-[13px] font-semibold text-primary">{frontLog.authorName}</p>
                  <span
                    aria-hidden="true"
                    className="mt-1 inline-flex items-center rounded-full border border-base-300/60 bg-base-200/85 px-2.5 py-1"
                  >
                    <span className="h-1.5 w-16 rounded-full bg-primary/12" />
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Stack pagination indicator matching PopularCafeCarousel */}
        <div role="group" aria-label="Choose a recent visit log" className="-mt-2 flex items-center justify-center gap-1">
          {HERO_VISIT_LOGS.map((log, position) => {
            const active = position === frontIndex;
            const direction = position === backLeftIndex ? "left" : "right";
            return (
              <button
                key={log.id}
                type="button"
                aria-label={`Show ${log.cafeName} visit log (${position + 1} of ${HERO_VISIT_LOGS.length})`}
                aria-current={active ? "true" : undefined}
                onClick={() => {
                  if (!active) bringToFront(position, direction);
                }}
                className="group grid size-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-accent"
              >
                <span
                  className={cn(
                    "h-1.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none",
                    active ? "w-5 bg-accent" : "w-1.5 bg-base-300 group-hover:bg-secondary",
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
