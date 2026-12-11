import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import brewedMarkNav from "../../assets/landing/brewed-mark-nav.svg";
import { NAV_LINKS } from "./landingData.js";
import { cn } from "../../lib/cn.js";

function LandingNavbar({ activeNav, onSelectNav, user }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const appPath = user?.role === "admin" ? "/admin" : "/home";
  const appLabel = user?.role === "admin" ? "Admin Panel" : "Go to Home";

  const handleNavClick = (id) => {
    onSelectNav(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4 sm:px-8">
      <div className="mx-auto flex h-[64px] w-full max-w-[1024px] items-center justify-between rounded-full border border-landing-border bg-surface/95 pl-4 pr-4 backdrop-blur-sm sm:pl-[24px] sm:pr-[25px]">
        <Link
          to="/"
          onClick={() => handleNavClick("discover")}
          className="inline-flex shrink-0 items-center gap-[7px] rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-amber"
          aria-label="Brewed home"
        >
          <span className="flex size-[30px] shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-landing-border p-px">
            <img src={brewedMarkNav} alt="" width={28} height={28} className="block shrink-0" />
          </span>
          <span className="font-landing-display text-[20px] leading-[26px] font-semibold text-primary">
            Brewed
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-[24px] md:flex">
          {NAV_LINKS.map((item) => {
            const active = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={cn(
                  "rounded-full font-landing-sans text-[14px] leading-[20px] font-bold tracking-[0.25px] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-amber",
                  active
                    ? "bg-landing-blush px-[14px] py-[6px] text-landing-ink"
                    : "text-landing-body hover:text-landing-ink",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-[16px] sm:flex">
          {user ? (
            <Link
              to={appPath}
              className="inline-flex items-center justify-center rounded-full bg-primary px-[20px] py-[8px] font-landing-sans text-[14px] leading-[20px] font-bold tracking-[0.25px] whitespace-nowrap text-base-100 transition-colors hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-amber"
            >
              {appLabel}
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="font-landing-sans text-[14px] leading-[20px] font-bold tracking-[0.25px] whitespace-nowrap text-landing-body transition-colors hover:text-landing-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-amber"
              >
                Sign in
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center justify-center rounded-full bg-primary px-[20px] py-[8px] font-landing-sans text-[14px] leading-[20px] font-bold tracking-[0.25px] whitespace-nowrap text-base-100 transition-colors hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-amber"
              >
                Start your diary
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex size-9 items-center justify-center rounded-full border border-landing-border text-landing-ink sm:hidden"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-[1024px] rounded-[16px] border border-landing-border bg-surface p-4 shadow-soft sm:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  className={cn(
                    "rounded-full px-3.5 py-2 font-landing-sans text-[14px] leading-[20px] font-bold tracking-[0.25px]",
                    active ? "bg-landing-blush text-landing-ink" : "text-landing-body",
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-3 flex items-center gap-3 border-t border-landing-border pt-3">
            {user ? (
              <Link
                to={appPath}
                className="flex-1 rounded-full bg-primary py-2 text-center font-landing-sans text-[14px] font-bold text-base-100"
              >
                {appLabel}
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="flex-1 rounded-full border border-landing-border py-2 text-center font-landing-sans text-[14px] font-bold text-landing-ink"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  className="flex-1 rounded-full bg-primary py-2 text-center font-landing-sans text-[14px] font-bold text-base-100"
                >
                  Start your diary
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default LandingNavbar;
