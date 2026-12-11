import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "../ui/Logo.jsx";
import Button from "../ui/Button.jsx";
import { navBtnClass } from "../layout/navStyles.js";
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
      <div className="mx-auto flex h-[54px] w-full max-w-[1024px] items-center justify-between rounded-full border border-base-300 bg-base-100/90 px-2.5 shadow-soft backdrop-blur">
        <Link
          to="/"
          onClick={() => handleNavClick("discover")}
          className="rounded-full px-3 focus-visible:outline-2 focus-visible:outline-accent"
          aria-label="Brewed home"
        >
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => handleNavClick(item.id)}
              className={navBtnClass(activeNav === item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          {user ? (
            <Button to={appPath} size="sm" shape="pill" className="px-4">
              {appLabel}
            </Button>
          ) : (
            <>
              <Link
                to="/login"
                className="flex h-8 items-center rounded-full px-3 text-sm font-medium text-base-content transition-colors hover:bg-base-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Log In
              </Link>
              <Button to="/signup" size="sm" shape="pill" className="px-4">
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
          className="grid size-9 place-items-center rounded-full text-base-content transition-colors hover:bg-base-200 focus-visible:outline-2 focus-visible:outline-accent sm:hidden"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-[1024px] rounded-3xl border border-base-300 bg-surface p-4 shadow-float sm:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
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
                <Button to="/login" variant="outline" shape="pill" block>
                  Log In
                </Button>
                <Button to="/signup" shape="pill" block>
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
