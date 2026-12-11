import { cn } from "../../lib/cn.js";
import { moveTabFocus } from "../../lib/tablistKeys.js";

// Sand track with a sliding espresso thumb (Sign Up / Log In).
function SegmentedControl({ options, value, onChange, className, label = "Choose" }) {
  const activeIndex = Math.max(0, options.findIndex((opt) => opt.value === value));
  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={moveTabFocus}
      className={cn("relative grid rounded-full bg-base-200 p-1", className)}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 bottom-1 left-1 rounded-full bg-primary transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{
          width: `calc((100% - 8px) / ${options.length})`,
          transform: `translate3d(${activeIndex * 100}%, 0, 0)`,
        }}
      />
      {options.map((opt, i) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={i === activeIndex ? 0 : -1}
            onClick={() => onChange(opt.value)}
            className={cn(
              "relative z-10 h-9 cursor-pointer rounded-full text-[15px] font-medium transition-colors duration-200",
              "focus-visible:outline-2 focus-visible:outline-accent",
              active ? "text-primary-content" : "text-base-content hover:text-primary",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export default SegmentedControl;
