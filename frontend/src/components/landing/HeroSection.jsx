import { useState } from "react";
import { Link } from "react-router-dom";
import iconSearchHero from "../../assets/landing/icon-search-hero.svg";
import iconPinHero from "../../assets/landing/icon-pin-hero.svg";
import iconBookmarkFilled from "../../assets/landing/icon-bookmark-filled.svg";
import iconBookmarkOutline from "../../assets/landing/icon-bookmark-outline.svg";
import iconRating from "../../assets/landing/icon-rating.svg";
import { HERO_VISIT_LOGS } from "./landingData.js";
import { cn } from "../../lib/cn.js";

function HeroSection({ searchInput, onSearchInputChange, onSearchSubmit, savedIds, onToggleSave }) {
  // Index 0 = Solstice Coffee in front, index 1 = back left, index 2 = back right
  const [frontIndex, setFrontIndex] = useState(0);

  const frontLog = HERO_VISIT_LOGS[frontIndex];
  const backLeftIndex = (frontIndex + 1) % HERO_VISIT_LOGS.length;
  const backRightIndex = (frontIndex + 2) % HERO_VISIT_LOGS.length;
  const backLeftLog = HERO_VISIT_LOGS[backLeftIndex];
  const backRightLog = HERO_VISIT_LOGS[backRightIndex];
  const isFrontSaved = savedIds.has(frontLog.id);

  return (
    <section
      id="discover"
      className="mx-auto grid w-full max-w-[1280px] scroll-mt-24 grid-cols-1 items-center gap-8 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-12 lg:pt-[48px] lg:pb-[64px]"
    >
      {/* Left Copy + Inline Café Search */}
      <div className="flex flex-col items-start gap-[24px] lg:col-span-6">
        <div className="flex w-full items-center gap-[8px]">
          <span className="h-px w-[24px] shrink-0 bg-landing-divider" aria-hidden="true" />
          <p className="font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.6px] uppercase text-landing-amber">
            YOUR PERSONAL CAFÉ DIARY
          </p>
        </div>

        <h1 className="w-full font-landing-display text-[42px] leading-[1.1] font-bold tracking-[-1px] text-primary sm:text-[56px] sm:leading-[62px]">
          Every cup{" "}
          <em className="font-bold italic text-landing-amber">deserves</em>
          <br />
          to be remembered.
        </h1>

        <p className="max-w-[592px] font-landing-sans text-[16px] leading-[26px] font-normal text-landing-body sm:text-[18px] sm:leading-[28px]">
          Discover independent cafés on an interactive neighborhood map, log every pour and pastry, and build a lasting
          archive of the places you love.
        </p>

        <form
          onSubmit={onSearchSubmit}
          role="search"
          aria-label="Inline café search"
          className="flex w-full max-w-[512px] items-center gap-[8px] rounded-full border border-landing-border bg-surface py-[7px] pr-[7px] pl-[17px]"
        >
          <img src={iconSearchHero} alt="" width={18} height={18} className="block shrink-0" />
          <input
            type="search"
            value={searchInput}
            onChange={(e) => onSearchInputChange(e.target.value)}
            placeholder="Search cafés by name, area, or type..."
            aria-label="Search cafés by name, area, or type"
            className="min-w-0 flex-1 bg-transparent px-[12px] py-[7px] font-landing-sans text-[14px] text-landing-ink placeholder:text-landing-body focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full border border-landing-border bg-landing-blush px-[21px] pt-[10px] pb-[11px] font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] text-landing-amber transition-colors hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-amber"
          >
            Find cafés
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-[24px] pt-[4px] font-landing-mono text-[12px] leading-[16px] font-medium text-landing-body">
          <span>1,420+ cafés mapped</span>
          <span>Private &amp; exportable</span>
        </div>
      </div>

      {/* Right: Fanned Recent Visit Log Stack */}
      <div className="relative flex min-h-[500px] items-center justify-center py-[24px] sm:min-h-[533px] lg:col-span-6">
        {/* Back Left Tilted Card */}
        <button
          type="button"
          onClick={() => setFrontIndex(backLeftIndex)}
          aria-label={`Bring ${backLeftLog.cafeName} visit log to front`}
          className="group absolute top-[29px] left-[2px] hidden h-[288px] w-[224px] -rotate-6 flex-col items-start justify-between rounded-[12px] border border-landing-border bg-landing-blush p-[17px] text-left opacity-90 transition-transform duration-300 hover:-translate-y-1 hover:-rotate-8 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-amber sm:flex"
        >
          <div className="w-full pt-[4px]">
            <p className="font-landing-mono text-[12px] leading-[16px] font-medium text-landing-body">
              {backLeftLog.shortDate}
            </p>
            <p className="pt-[7px] font-landing-sans text-[16px] leading-[22px] font-bold text-landing-ink">
              {backLeftLog.shortName}
            </p>
            <p className="font-landing-sans text-[14px] leading-[20px] font-normal text-landing-body">
              {backLeftLog.shortMeta}
            </p>
          </div>
          <p
            className={cn(
              "font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px]",
              backLeftLog.highlightTone === "slate" ? "text-landing-slate" : "text-landing-amber",
            )}
          >
            {backLeftLog.highlightOrder}
          </p>
        </button>

        {/* Back Right Tilted Card */}
        <button
          type="button"
          onClick={() => setFrontIndex(backRightIndex)}
          aria-label={`Bring ${backRightLog.cafeName} visit log to front`}
          className="group absolute top-[45px] right-[2px] hidden h-[288px] w-[224px] rotate-6 flex-col items-end justify-between rounded-[12px] border border-landing-border bg-landing-blush p-[17px] text-right opacity-90 transition-transform duration-300 hover:-translate-y-1 hover:rotate-8 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-amber sm:flex"
        >
          <div className="flex w-full flex-col items-end pt-[4px]">
            <p className="font-landing-mono text-[12px] leading-[16px] font-medium text-landing-body">
              {backRightLog.shortDate}
            </p>
            <p className="pt-[7px] font-landing-sans text-[16px] leading-[22px] font-bold text-landing-ink">
              {backRightLog.shortName}
            </p>
            <p className="font-landing-sans text-[14px] leading-[20px] font-normal text-landing-body">
              {backRightLog.shortMeta}
            </p>
          </div>
          <p
            className={cn(
              "font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px]",
              backRightLog.highlightTone === "slate" ? "text-landing-slate" : "text-landing-amber",
            )}
          >
            {backRightLog.highlightOrder}
          </p>
        </button>

        {/* Front Elevated Visit Log Card */}
        <article className="relative z-10 flex w-full max-w-[448px] flex-col gap-[16px] rounded-[12px] border border-landing-border bg-surface p-[17px]">
          <div className="flex w-full items-center justify-between gap-2">
            <span className="rounded-full bg-landing-blush px-[12px] py-[4px] font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] uppercase text-landing-amber">
              RECENT VISIT LOG
            </span>
            <span className="font-landing-mono text-[12px] leading-[16px] font-medium text-landing-body">
              {frontLog.timestamp}
            </span>
          </div>

          <div className="relative h-[178px] w-full overflow-hidden rounded-[4px] border border-landing-border bg-surface">
            <div className="absolute bottom-[10px] left-[10px] inline-flex items-center gap-[4px] rounded-full border border-landing-border bg-base-100/95 px-[13px] py-[5px]">
              <img src={iconPinHero} alt="" width={14} height={14} className="block shrink-0" />
              <span className="font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] text-landing-ink">
                {frontLog.location}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onToggleSave(frontLog.id)}
              aria-pressed={isFrontSaved}
              aria-label={`${isFrontSaved ? "Remove bookmark for" : "Bookmark"} ${frontLog.cafeName}`}
              className={cn(
                "absolute right-[10px] bottom-[10px] flex size-[32px] items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-amber",
                isFrontSaved
                  ? "bg-landing-amber"
                  : "border border-landing-border bg-base-100/95 hover:bg-landing-blush",
              )}
            >
              <img
                src={isFrontSaved ? iconBookmarkFilled : iconBookmarkOutline}
                alt=""
                width={16}
                height={16}
                className="block shrink-0"
              />
            </button>
          </div>

          <div className="flex w-full items-start justify-between gap-3">
            <div>
              <h2 className="font-landing-display text-[20px] leading-[26px] font-semibold text-landing-ink">
                {frontLog.cafeName}
              </h2>
              <p className="font-landing-sans text-[14px] leading-[20px] font-normal text-landing-body">
                {frontLog.subtitle}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-[6px] pt-[4px]">
              <img src={iconRating} alt="" width={16} height={16} className="block shrink-0" />
              <span className="font-landing-mono text-[14px] leading-[20px] font-medium text-landing-ink">
                {frontLog.rating}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-start gap-[4px]">
            {frontLog.orders.map((order) => (
              <span
                key={order}
                className="rounded-full border border-landing-border bg-landing-blush px-[13px] py-[5px] font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] text-landing-ink"
              >
                {order}
              </span>
            ))}
          </div>

          <div className="w-full rounded-[4px] bg-landing-blush p-[8px]">
            <p className="font-landing-sans text-[14px] leading-[20px] font-normal text-landing-body">
              {frontLog.note}
            </p>
          </div>

          <div className="flex w-full items-center justify-between border-t border-landing-border pt-[9px]">
            <div className="flex items-center gap-[8px]">
              <span className="flex size-[28px] shrink-0 items-center justify-center rounded-full bg-landing-amber font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] text-white">
                {frontLog.authorInitial}
              </span>
              <div>
                <p className="font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] text-landing-ink">
                  {frontLog.authorName}
                </p>
                <p className="font-landing-mono text-[12px] leading-[16px] font-medium text-landing-body">
                  {frontLog.authorMeta}
                </p>
              </div>
            </div>
            <Link
              to={`/explore?q=${encodeURIComponent(frontLog.cafeName)}`}
              className="font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] whitespace-nowrap text-landing-amber hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-amber"
            >
              View café →
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}

export default HeroSection;
