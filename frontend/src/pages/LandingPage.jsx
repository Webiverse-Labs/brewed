import { useState } from "react";
import { Link } from "react-router-dom";
import LandingNavbar from "../components/landing/LandingNavbar.jsx";
import HeroSection from "../components/landing/HeroSection.jsx";
import CuratedSection from "../components/landing/CuratedSection.jsx";
import StepsSection from "../components/landing/StepsSection.jsx";
import { CURATED_CAFES } from "../components/landing/landingData.js";
import { useAuth } from "../hooks/useAuth.js";
import brewedMarkFooter from "../assets/landing/brewed-mark-footer.svg";

function LandingPage() {
  const { user } = useAuth() ?? {};
  const [activeNav, setActiveNav] = useState("discover");
  const primaryCtaTo = user ? (user.role === "admin" ? "/admin" : "/home") : "/signup";
  const primaryCtaLabel = user ? (user.role === "admin" ? "Open Admin Panel" : "Go to Home") : "Create free account";
  const [searchInput, setSearchInput] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const [savedIds, setSavedIds] = useState(
    () => new Set(CURATED_CAFES.filter((cafe) => cafe.defaultSaved).map((cafe) => cafe.id)),
  );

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
    <div className="flex min-h-screen flex-col bg-base-100 text-primary">
      <LandingNavbar activeNav={activeNav} onSelectNav={setActiveNav} user={user} />

      <main className="flex flex-1 flex-col items-center pb-[64px]">
        <HeroSection
          searchInput={searchInput}
          onSearchInputChange={setSearchInput}
          onSearchSubmit={handleSearchSubmit}
          savedIds={savedIds}
          onToggleSave={toggleSave}
        />

        <CuratedSection
          activeQuery={activeQuery}
          onClearQuery={handleClearQuery}
          savedIds={savedIds}
          onToggleSave={toggleSave}
        />

        <StepsSection />

        {/* Section 4: Closing CTA Card */}
        <section className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
          <div className="flex w-full flex-col items-center gap-[16px] rounded-[16px] border border-landing-border bg-landing-blush px-6 py-12 text-center sm:px-[33px] sm:py-[65px]">
            <p className="font-landing-sans text-[12px] leading-[16px] font-bold tracking-[0.6px] uppercase text-landing-amber">
              READY FOR YOUR FIRST LOG?
            </p>
            <h2 className="max-w-[576px] font-landing-display text-[32px] leading-[1.15] font-bold tracking-[-0.5px] text-primary sm:text-[40px] sm:leading-[46px]">
              Your next favorite
              <br />
              corner table is waiting.
            </h2>
            <p className="max-w-[448px] font-landing-sans text-[16px] leading-[24px] font-normal text-landing-body">
              Create a free café diary in seconds and keep every neighborhood gem, order, and tasting note in one warm
              place.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-[16px] pt-[8px]">
              <Link
                to={primaryCtaTo}
                className="inline-flex items-center justify-center rounded-full bg-primary px-[24px] py-[12px] font-landing-sans text-[14px] leading-[20px] font-bold tracking-[0.25px] text-base-100 transition-colors hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-amber"
              >
                {primaryCtaLabel}
              </Link>
              <Link
                to="/explore"
                className="inline-flex items-center justify-center rounded-full border border-landing-border bg-surface px-[25px] py-[13px] font-landing-sans text-[14px] leading-[20px] font-bold tracking-[0.25px] text-landing-ink transition-colors hover:bg-base-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-amber"
              >
                Open Explore map
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-landing-border bg-base-100">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center justify-between gap-4 px-5 py-[31px] sm:flex-row sm:px-[32px]">
          <div className="flex items-center gap-[7px]">
            <span className="flex size-[22px] shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-landing-border p-px">
              <img src={brewedMarkFooter} alt="" width={20} height={20} className="block shrink-0" />
            </span>
            <p className="font-landing-sans text-[14px] leading-[20px] font-normal text-landing-body">
              © 2026 Webiverse Labs. All rights reserved.
            </p>
          </div>
          <nav aria-label="Footer" className="flex items-center gap-[24px]">
            <Link
              to="/privacy"
              className="font-landing-sans text-[14px] leading-[20px] font-normal text-landing-body transition-colors hover:text-landing-ink hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="font-landing-sans text-[14px] leading-[20px] font-normal text-landing-body transition-colors hover:text-landing-ink hover:underline"
            >
              Terms &amp; Conditions
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
