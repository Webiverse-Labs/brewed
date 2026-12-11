import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LandingNavbar from "../components/landing/LandingNavbar.jsx";
import HeroSection from "../components/landing/HeroSection.jsx";
import CuratedSection from "../components/landing/CuratedSection.jsx";
import StepsSection from "../components/landing/StepsSection.jsx";
import Button from "../components/ui/Button.jsx";
import Logo from "../components/ui/Logo.jsx";
import SectionLabel from "../components/ui/SectionLabel.jsx";
import { FALLBACK_CURATED_CAFES } from "../components/landing/landingData.js";
import { useAuth } from "../hooks/useAuth.js";
import api from "../lib/api.js";

function LandingPage() {
  const { user } = useAuth() ?? {};
  const [activeNav, setActiveNav] = useState("discover");
  const [searchInput, setSearchInput] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const [liveCafes, setLiveCafes] = useState(null);
  const [savedIds, setSavedIds] = useState(
    () => new Set(FALLBACK_CURATED_CAFES.filter((cafe) => cafe.defaultSaved).map((cafe) => cafe.id)),
  );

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

  const primaryCtaTo = user ? (user.role === "admin" ? "/admin" : "/home") : "/signup";
  const primaryCtaLabel = user ? (user.role === "admin" ? "Open Admin Panel" : "Go to Home") : "Create free account";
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

  return (
    <div className="flex min-h-screen flex-col bg-base-100 text-base-content">
      <LandingNavbar activeNav={activeNav} onSelectNav={setActiveNav} user={user} />

      <main className="flex flex-1 flex-col items-center pb-16 md:pb-20">
        <HeroSection
          searchInput={searchInput}
          onSearchInputChange={setSearchInput}
          onSearchSubmit={handleSearchSubmit}
          savedIds={savedIds}
          onToggleSave={toggleSave}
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
              <Button to={primaryCtaTo} shape="pill" className="px-6">
                {primaryCtaLabel}
              </Button>
              <Button to="/explore" variant="outline" shape="pill" className="px-6">
                Open Explore map
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-base-300 bg-base-100 px-5 py-6 text-[13px] text-secondary md:px-10">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Logo className="text-base-content" />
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
