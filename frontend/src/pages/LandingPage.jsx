import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import LandingNavbar from "../components/landing/LandingNavbar.jsx";
import HeroSection from "../components/landing/HeroSection.jsx";
import AuthSection from "../components/landing/AuthSection.jsx";
import CuratedSection from "../components/landing/CuratedSection.jsx";
import StepsSection from "../components/landing/StepsSection.jsx";
import Button from "../components/ui/Button.jsx";
import Logo from "../components/ui/Logo.jsx";
import SectionLabel from "../components/ui/SectionLabel.jsx";
import { FALLBACK_CURATED_CAFES } from "../components/landing/landingData.js";
import { useAuth } from "../hooks/useAuth.js";
import api from "../lib/api.js";

const ADMIN_CLICKS = 5;
const CLICK_GAP_MS = 1500;

function LandingPage() {
  const { user } = useAuth() ?? {};
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const authParam = searchParams.get("auth");
  const logoClicks = useRef({ count: 0, last: 0 });

  const [activeNav, setActiveNav] = useState("discover");
  const [authFocusTick, setAuthFocusTick] = useState(0);
  const didScrollOnEntry = useRef(false);
  const authMode =
    authParam === "login" || authParam === "signup"
      ? authParam
      : location.state?.from
        ? "login"
        : "signup";
  const [searchInput, setSearchInput] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const [liveCafes, setLiveCafes] = useState(null);
  const [savedIds, setSavedIds] = useState(
    () => new Set(FALLBACK_CURATED_CAFES.filter((cafe) => cafe.defaultSaved).map((cafe) => cafe.id)),
  );

  // Smoothly scroll to the embedded auth section once on external arrivals targeting #auth or ?auth=...
  useEffect(() => {
    if (didScrollOnEntry.current) return;
    if (location.hash === "#auth" || authParam === "login" || authParam === "signup") {
      didScrollOnEntry.current = true;
      window.requestAnimationFrame(() => {
        document.getElementById("auth")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, [location.hash, authParam]);

  // Pull live public cafés when the API is available; fall back seamlessly to curated previews.
  useEffect(() => {
    let cancelled = false;
    api
      .get("/cafes?sort=popular&limit=4")
      .then(({ data }) => {
        if (!cancelled && Array.isArray(data?.cafes) && data.cafes.length > 0) {
          setLiveCafes(data.cafes);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const handleAuthModeChange = useCallback(
    (nextMode) => {
      const next = new URLSearchParams(searchParams);
      next.set("auth", nextMode);
      // preventScrollReset keeps React Router's ScrollRestoration from snapping back to top during smooth scroll.
      setSearchParams(next, { replace: true, preventScrollReset: true });
    },
    [searchParams, setSearchParams],
  );

  const openAuthSection = useCallback(
    (mode) => {
      didScrollOnEntry.current = true;
      handleAuthModeChange(mode);
      setAuthFocusTick((tick) => tick + 1);
      window.requestAnimationFrame(() => {
        document.getElementById("auth")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    },
    [handleAuthModeChange],
  );

  const appPath = user?.role === "admin" ? "/admin" : "/home";
  const appLabel = user?.role === "admin" ? "Open Admin Panel" : "Go to Home";
  const displayedCafes = liveCafes ?? FALLBACK_CURATED_CAFES;

  const toggleSave = (id) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setActiveQuery(searchInput);
    document.getElementById("curated")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleClearQuery = () => {
    setSearchInput("");
    setActiveQuery("");
  };

  // Hidden 5-click admin access trigger preserved on the footer wordmark.
  const handleFooterLogoClick = () => {
    const now = Date.now();
    const c = logoClicks.current;
    c.count = now - c.last < CLICK_GAP_MS ? c.count + 1 : 1;
    c.last = now;
    if (c.count === ADMIN_CLICKS) {
      c.count = 0;
      navigate("/admin/login");
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-base-100 text-base-content">
      <LandingNavbar activeNav={activeNav} onSelectNav={setActiveNav} onOpenAuth={openAuthSection} user={user} />

      <main className="flex flex-1 flex-col items-center pb-16 md:pb-20">
        <HeroSection
          searchInput={searchInput}
          onSearchInputChange={setSearchInput}
          onSearchSubmit={handleSearchSubmit}
          savedIds={savedIds}
          onToggleSave={toggleSave}
        />

        <AuthSection
          authMode={authMode}
          onAuthModeChange={handleAuthModeChange}
          focusTick={authFocusTick}
          user={user}
        />

        <CuratedSection
          cafes={displayedCafes}
          isLiveData={Boolean(liveCafes)}
          activeQuery={activeQuery}
          onClearQuery={handleClearQuery}
          savedIds={savedIds}
          onToggleSave={toggleSave}
        />

        <StepsSection />

        {/* Closing CTA Card */}
        <section className="mx-auto mt-16 w-full max-w-[1160px] px-5 md:px-10">
          <div className="flex w-full flex-col items-center gap-4 rounded-3xl border border-base-300 bg-accent-soft px-6 py-14 text-center shadow-soft sm:px-10 sm:py-16">
            <SectionLabel as="p">Ready for your first log?</SectionLabel>
            <h2 className="max-w-xl font-display text-[32px] leading-tight font-medium text-primary sm:text-[40px]">
              Your next favorite corner table is waiting.
            </h2>
            <p className="max-w-md text-[15px] leading-relaxed text-secondary sm:text-[16px]">
              Create a free café diary in seconds and keep every neighborhood gem, order, and tasting note in one warm
              place.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {user ? (
                <Button to={appPath} shape="pill" className="px-6">
                  {appLabel}
                </Button>
              ) : (
                <Button type="button" onClick={() => openAuthSection("signup")} shape="pill" className="px-6">
                  Create free account
                </Button>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-base-300 bg-base-100 px-5 py-6 text-[13px] text-secondary md:px-10">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div onClick={handleFooterLogoClick} className="touch-manipulation select-none">
              <Logo className="text-base-content" />
            </div>
            <span aria-hidden="true" className="hidden text-base-300 sm:inline">
              ·
            </span>
            <p>© 2026 Webiverse Labs. All rights reserved.</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-5">
            <Link to="/privacy" className="transition-colors hover:text-base-content hover:underline">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-base-content hover:underline">
              Terms &amp; Conditions
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
