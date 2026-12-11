import { Link } from "react-router-dom";
import { Bookmark, ChevronRight, MapPin } from "lucide-react";
import Button from "../ui/Button.jsx";
import CoffeeBean from "../ui/CoffeeBean.jsx";
import SectionLabel from "../ui/SectionLabel.jsx";
import CafeImg from "../cafe/CafeImg.jsx";
import { cn } from "../../lib/cn.js";

function CuratedSection({ cafes, isLiveData, activeQuery, onClearQuery, savedIds, onToggleSave }) {
  const normalized = activeQuery.trim().toLowerCase();
  const visibleCafes = normalized
    ? cafes.filter((cafe) =>
        [cafe.name, cafe.area, ...(cafe.tags ?? []), cafe.signature ?? ""].some((field) =>
          field.toLowerCase().includes(normalized),
        ),
      )
    : cafes;

  return (
    <section
      id="curated"
      className="mx-auto flex w-full max-w-[1160px] scroll-mt-24 flex-col gap-7 border-t border-base-300 px-5 py-16 md:px-10"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1.5">
          <SectionLabel as="p">Curated in your neighborhood</SectionLabel>
          <h2 className="font-display text-[30px] leading-tight font-medium text-primary sm:text-[36px]">
            Cafés worth the detour
          </h2>
        </div>

        <Link
          to={normalized ? `/explore?q=${encodeURIComponent(activeQuery.trim())}` : "/explore"}
          className="inline-flex items-center gap-0.5 text-sm font-medium text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Explore all cafés <ChevronRight size={15} />
        </Link>
      </div>

      {normalized && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-box border border-base-300 bg-accent-soft px-4 py-3 text-sm text-base-content">
          <p>
            Showing {visibleCafes.length} curated {visibleCafes.length === 1 ? "match" : "matches"} for{" "}
            <span className="font-semibold">“{activeQuery.trim()}”</span>
          </p>
          <div className="flex items-center gap-4">
            <Link
              to={`/explore?q=${encodeURIComponent(activeQuery.trim())}`}
              className="text-[13px] font-medium text-accent hover:underline"
            >
              Search full map
            </Link>
            <button
              type="button"
              onClick={onClearQuery}
              className="text-[13px] font-medium text-secondary hover:text-primary hover:underline"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {visibleCafes.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleCafes.map((cafe) => {
            const saved = savedIds.has(cafe.id);
            const primaryTag = cafe.tags?.[0];
            const cardHref = isLiveData ? `/cafes/${cafe.id}` : `/explore?q=${encodeURIComponent(cafe.name)}`;

            return (
              <article
                key={cafe.id}
                className="group flex flex-col overflow-hidden rounded-box border border-base-300 bg-surface transition-shadow hover:shadow-soft"
              >
                <div className="relative h-40 w-full overflow-hidden">
                  {cafe.photo ? (
                    <CafeImg cafe={cafe} />
                  ) : (
                    <div className="relative flex size-full items-center justify-center bg-base-200 text-muted">
                      <CoffeeBean size={40} filled={false} className="text-primary/15 transition-transform duration-300 group-hover:scale-105" />
                    </div>
                  )}

                  {primaryTag && (
                    <span className="absolute top-3 left-3 rounded-full border border-base-300 bg-base-100/95 px-2.5 py-1 text-xs font-medium text-primary backdrop-blur-xs">
                      {primaryTag}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onToggleSave(cafe.id)}
                    aria-pressed={saved}
                    aria-label={`${saved ? "Remove" : "Save"} ${cafe.name}`}
                    className={cn(
                      "absolute top-3 right-3 grid size-8 place-items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                      saved
                        ? "bg-accent text-accent-content"
                        : "bg-neutral-100 text-base-content hover:bg-base-300",
                    )}
                  >
                    <Bookmark size={14} fill={saved ? "currentColor" : "none"} />
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <div>
                    <Link
                      to={cardHref}
                      className="block truncate font-display text-[16px] font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      {cafe.name}
                    </Link>
                    <p className="mt-1 flex items-center gap-1 text-[13px] text-secondary">
                      <MapPin size={13} className="shrink-0" aria-hidden="true" />
                      <span className="truncate">{cafe.area}</span>
                    </p>
                    <div
                      aria-hidden="true"
                      className="mt-3 flex flex-col gap-1.5 rounded-xl border border-base-300/60 bg-base-200/80 px-3 py-2.5"
                    >
                      <span className="h-2 w-11/12 rounded-full bg-primary/12" />
                      <span className="h-2 w-2/3 rounded-full bg-primary/10" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-base-300 pt-2.5">
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center gap-1.5 rounded-full border border-base-300/70 bg-accent-soft/80 px-2.5 py-1.5"
                    >
                      <span className="h-2 w-12 rounded-full bg-primary/12" />
                      <span className="h-2 w-4 rounded-full bg-accent/25" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center rounded-full border border-base-300/60 bg-base-200/85 px-2.5 py-1.5"
                    >
                      <span className="h-2 w-12 rounded-full bg-primary/12" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-box border border-base-300 bg-surface p-8 text-center">
          <p className="text-[15px] text-secondary">No curated preview cafés matched that query yet.</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Button to={`/explore?q=${encodeURIComponent(activeQuery.trim())}`} size="sm" shape="pill">
              Search all cafés on Explore map
            </Button>
            <Button variant="outline" size="sm" shape="pill" onClick={onClearQuery}>
              Reset preview
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}

export default CuratedSection;
