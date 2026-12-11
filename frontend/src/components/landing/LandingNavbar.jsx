import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "../ui/Logo.jsx";
import Button from "../ui/Button.jsx";
import { NAV_LINKS } from "./landingData.js";
import { cn } from "../../lib/cn.js";

function LandingNavbar({ activeNav, onSelectNav, onOpenAuth, user }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });
  const [pillBouncing, setPillBouncing] = useState(false);
  const [pulsingAuth, setPulsingAuth] = useState(null);
  const navRef = useRef(null);
  const linkRefs = useRef({});
  const bounceTimer = useRef(null);

  const appPath = user?.role === "admin" ? "/admin" : "/home";
  const appLabel = user?.role === "admin" ? "Admin Panel" : "Go to Home";

  const measurePill = useCallback(() => {
    const activeEl = linkRefs.current[activeNav];
    if (!activeEl || !activeEl.offsetWidth) return;
    setPill({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, [activeNav]);

  useLayoutEffect(() => {
    measurePill();
  }, [measurePill]);

  useEffect(() => {
    window.addEventListener("resize", measurePill);
    return () => {
      window.removeEventListener("resize", measurePill);
      if (bounceTimer.current) clearTimeout(bounceTimer.current);
    };
  }, [measurePill]);

  const triggerPillBounce = () => {
    setPillBouncing(true);
    if (bounceTimer.current) clearTimeout(bounceTimer.current);
    bounceTimer.current = setTimeout(() => setPillBouncing(false), 240);
  };

  const handleNavClick = (event, item) => {
    if (event) event.preventDefault();
    onSelectNav(item.id);
    setMobileOpen(false);
    triggerPillBounce();

    const target = document.getElementById(item.id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history?.replaceState?.(null, "", item.href);
    }
  };

  const handleAuthAction = (mode) => {
    setPulsingAuth(null);
    window.requestAnimationFrame(() => setPulsingAuth(mode));
    setMobileOpen(false);
    onOpenAuth?.(mode);
  };

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4 sm:px-8">
      <div className="mx-auto flex h-[54px] w-full max-w-[1024px] items-center justify-between rounded-full border border-base-300 bg-base-100/90 px-2.5 shadow-soft backdrop-blur">
        <Link
          to="/"
          onClick={(e) => handleNavClick(e, NAV_LINKS[0])}
          className="rounded-full px-3 transition-transform duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-accent motion-reduce:transform-none"
          aria-label="Brewed home"
        >
          <Logo />
        </Link>

        <nav ref={navRef} aria-label="Primary" className="relative hidden items-center gap-1 md:flex">
          {pill.ready && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-0 rounded-full bg-primary transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{
                width: `${pill.width}px`,
                transform: `translate3d(${pill.left}px, 0, 0) scale(${pillBouncing ? "0.96, 0.94" : "1, 1"})`,
              }}
            />
          )}
          {NAV_LINKS.map((item) => {
            const active = activeNav === item.id;
            return (
              <a
                key={item.id}
                ref={(el) => {
                  linkRefs.current[item.id] = el;
                }}
                href={item.href}
                aria-current={active ? "location" : undefined}
                onClick={(e) => handleNavClick(e, item)}
                className={cn(
                  "relative z-10 flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[15px] whitespace-nowrap transition-[color,background-color,transform] duration-200 active:scale-95 motion-reduce:transform-none",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  active
                    ? pill.ready
                      ? "text-primary-content"
                      : "bg-primary text-primary-content"
                    : "text-base-content hover:bg-base-200/80",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          {user ? (
            <Button to={appPath} size="sm" shape="pill" className="px-4 transition-transform active:scale-95">
              {appLabel}
            </Button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => handleAuthAction("login")}
                onAnimationEnd={() => setPulsingAuth((curr) => (curr === "login" ? null : curr))}
                className={cn(
                  "flex h-8 cursor-pointer items-center rounded-full px-3 text-sm font-medium text-base-content transition-[color,background-color,transform] duration-200 hover:bg-base-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transform-none",
                  pulsingAuth === "login" && "nav-btn-click",
                )}
              >
                Log In
              </button>
              <Button
                type="button"
                onClick={() => handleAuthAction("signup")}
                onAnimationEnd={() => setPulsingAuth((curr) => (curr === "signup" ? null : curr))}
                size="sm"
                shape="pill"
                className={cn(
                  "cursor-pointer px-4 transition-[color,background-color,transform] duration-200 active:scale-95 motion-reduce:transform-none",
                  pulsingAuth === "signup" && "nav-btn-click",
                )}
              >
                Start your diary
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="grid size-9 place-items-center rounded-full text-base-content transition-[background-color,transform] duration-200 hover:bg-base-200 active:scale-90 focus-visible:outline-2 focus-visible:outline-accent sm:hidden"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="nav-menu-enter mx-auto mt-2 max-w-[1024px] rounded-3xl border border-base-300 bg-surface p-4 shadow-float sm:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                aria-current={activeNav === item.id ? "location" : undefined}
                onClick={(e) => handleNavClick(e, item)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-[color,background-color,transform] duration-200 active:scale-[0.98]",
                  activeNav === item.id ? "bg-primary text-primary-content" : "text-base-content hover:bg-base-200",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex items-center gap-2 border-t border-base-300 pt-3">
            {user ? (
              <Button to={appPath} shape="pill" block>
                {appLabel}
              </Button>
            ) : (
              <>
                <Button type="button" onClick={() => handleAuthAction("login")} variant="outline" shape="pill" block>
                  Log In
                </Button>
                <Button type="button" onClick={() => handleAuthAction("signup")} shape="pill" block>
                  Start your diary
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default LandingNavbar;
