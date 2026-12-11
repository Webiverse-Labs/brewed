import { Link } from "react-router-dom";
import iconBookmarkFilled from "../../assets/landing/icon-bookmark-filled.svg";
import iconBookmarkOutline from "../../assets/landing/icon-bookmark-outline.svg";
import iconPinCard from "../../assets/landing/icon-pin-card.svg";
import { CURATED_CAFES } from "./landingData.js";
import { cn } from "../../lib/cn.js";

function CuratedSection({ activeQuery, onClearQuery, savedIds, onToggleSave }) {
  const normalized = activeQuery.trim().toLowerCase();
  const visibleCafes = normalized
    ? CURATED_CAFES.filter((cafe) =>
        [cafe.name, cafe.location, cafe.tag, cafe.signature].some((field) =>
          field.toLowerCase().includes(normalized),
        ),
      )
    : CURATED_CAFES;

  return (
    <section
      id="curated"
      className="mx-auto flex w-full max-w-[1280px] scroll-mt-24 flex-col gap-[32px] border-t border-landing-border px-5 pt-[65px] pb-[64px] sm:px-8"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-[4px]">
          <p className="font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.6px] uppercase text-landing-amber">
            CURATED IN YOUR NEIGHBORHOOD
          </p>
          <h2 className="font-landing-display text-[32px] leading-[1.15] font-bold tracking-[-0.5px] text-primary sm:text-[40px] sm:leading-[46px]">
            Cafés worth the detour
          </h2>
        </div>

        <Link
          to={normalized ? `/explore?q=${encodeURIComponent(activeQuery.trim())}` : "/explore"}
          className="font-landing-sans text-[14px] leading-[20px] font-bold tracking-[0.25px] whitespace-nowrap text-landing-amber hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-amber"
        >
          Explore all cafés →
        </Link>
      </div>

      {normalized && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-landing-border bg-landing-blush px-4 py-2.5 text-[14px] text-landing-body">
          <p className="font-landing-sans">
            Showing {visibleCafes.length} curated {visibleCafes.length === 1 ? "match" : "matches"} for{" "}
            <span className="font-bold text-landing-ink">“{activeQuery.trim()}”</span>
          </p>
          <div className="flex items-center gap-4">
            <Link
              to={`/explore?q=${encodeURIComponent(activeQuery.trim())}`}
              className="font-landing-sans text-[13px] font-bold text-landing-amber hover:underline"
            >
              Search full map →
            </Link>
            <button
              type="button"
              onClick={onClearQuery}
              className="font-landing-sans text-[13px] font-bold text-landing-ink hover:underline"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {visibleCafes.length > 0 ? (
        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {visibleCafes.map((cafe) => {
            const saved = savedIds.has(cafe.id);
            return (
              <article
                key={cafe.id}
                className="flex flex-col overflow-hidden rounded-[12px] border border-landing-border bg-surface"
              >
                <div className="relative h-[176px] w-full bg-surface">
                  <span className="absolute top-[12px] left-[12px] rounded-full border border-landing-border bg-base-100/95 px-[13px] py-[5px] font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] text-landing-ink">
                    {cafe.tag}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleSave(cafe.id)}
                    aria-pressed={saved}
                    aria-label={`${saved ? "Remove" : "Save"} ${cafe.name}`}
                    className={cn(
                      "absolute top-[12px] right-[12px] flex size-[32px] items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-amber",
                      saved
                        ? "bg-landing-amber"
                        : "border border-landing-border bg-base-100/95 hover:bg-landing-blush",
                    )}
                  >
                    <img
                      src={saved ? iconBookmarkFilled : iconBookmarkOutline}
                      alt=""
                      width={16}
                      height={16}
                      className="block shrink-0"
                    />
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-[8px] p-[16px]">
                  <div>
                    <h3 className="font-landing-sans text-[16px] leading-[22px] font-bold text-landing-ink">
                      {cafe.name}
                    </h3>
                    <div className="flex items-center gap-[4px] pt-[4px]">
                      <img src={iconPinCard} alt="" width={14} height={14} className="block shrink-0" />
                      <p className="truncate font-landing-sans text-[14px] leading-[20px] font-normal text-landing-body">
                        {cafe.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-landing-border pt-[9px]">
                    <span className="font-landing-mono text-[12px] leading-[16px] font-medium whitespace-nowrap text-landing-amber">
                      {cafe.ratingText}
                    </span>
                    <span className="truncate font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.5px] text-landing-body">
                      {cafe.signature}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-[12px] border border-landing-border bg-surface p-8 text-center">
          <p className="font-landing-sans text-[15px] text-landing-body">
            No curated preview cafés matched that query yet.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={`/explore?q=${encodeURIComponent(activeQuery.trim())}`}
              className="rounded-full bg-primary px-5 py-2 font-landing-sans text-[13px] font-bold text-base-100"
            >
              Search all cafés on Explore map
            </Link>
            <button
              type="button"
              onClick={onClearQuery}
              className="rounded-full border border-landing-border bg-surface px-5 py-2 font-landing-sans text-[13px] font-bold text-landing-ink"
            >
              Reset preview
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default CuratedSection;
