import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Bookmark, Globe, Lock, Map, Plus } from "lucide-react";
import AuthFormCard from "../auth/AuthFormCard.jsx";
import Button from "../ui/Button.jsx";
import CoffeeBean from "../ui/CoffeeBean.jsx";
import Logo from "../ui/Logo.jsx";
import SectionLabel from "../ui/SectionLabel.jsx";

const ADMIN_CLICKS = 5;
const CLICK_GAP_MS = 1500;

const perks = [
  {
    icon: CoffeeBean,
    title: "Rate cafés and every order",
    description: "Score spots and individual drinks on Brewed's 5-bean scale.",
  },
  {
    icon: Globe,
    title: "Public reviews or private diary",
    description: "Share recommendations with coffee lovers or keep notes just for yourself.",
  },
  {
    icon: Bookmark,
    title: "Save your neighborhood trail",
    description: "Build a personal wishlist of cafés you want to visit next.",
  },
];

const routeLabel = (pathname) => {
  if (!pathname) return null;
  if (pathname.startsWith("/explore")) return "Explore Map";
  if (pathname.startsWith("/log")) return "Log a Visit";
  if (pathname.startsWith("/cafes/")) return "that café";
  if (pathname.startsWith("/profile") || pathname.startsWith("/u/")) return "Profile";
  if (pathname.startsWith("/notifications")) return "Notifications";
  if (pathname.startsWith("/settings")) return "Settings";
  if (pathname.startsWith("/home")) return "your Brewed Home";
  return "Brewed";
};

function AuthSection({ authMode, onAuthModeChange, focusTick = 0, user }) {
  const navigate = useNavigate();
  const { state } = useLocation();
  const clicks = useRef({ count: 0, last: 0 });
  const [arriving, setArriving] = useState(false);
  const isSignup = authMode === "signup";
  const pendingDestination = routeLabel(state?.from?.pathname);

  useEffect(() => {
    if (focusTick <= 0) return;
    let frame = window.requestAnimationFrame(() => setArriving(true));
    return () => window.cancelAnimationFrame(frame);
  }, [focusTick]);

  // Preserves Brewed's hidden 5-click admin access trigger on the wordmark.
  const onLogoClick = () => {
    const now = Date.now();
    const c = clicks.current;
    c.count = now - c.last < CLICK_GAP_MS ? c.count + 1 : 1;
    c.last = now;
    if (c.count === ADMIN_CLICKS) {
      c.count = 0;
      navigate("/admin/login");
    }
  };

  if (user) {
    const firstName = user.name?.split(" ")[0] || "back";
    const isAdmin = user.role === "admin";
    return (
      <section
        id="auth"
        aria-label="Account shortcut"
        className="mx-auto w-full max-w-[1160px] scroll-mt-24 border-t border-base-300 px-5 py-14 md:px-10"
      >
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-base-300 bg-surface p-7 shadow-soft md:flex-row md:items-center md:p-8">
          <div className="flex flex-col gap-1.5">
            <SectionLabel as="p">Signed in</SectionLabel>
            <h2 className="font-display text-[28px] leading-tight font-medium text-primary sm:text-[32px]">
              Welcome back, {firstName}.
            </h2>
            <p className="text-[15px] text-secondary">
              {isAdmin
                ? "Your administrator session is active. Jump straight into the Brewed admin dashboard."
                : "Your café diary is ready. Continue discovering spots, exploring the map, or logging your latest cup."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {isAdmin ? (
              <Button to="/admin" shape="pill" className="px-6">
                Open Admin Panel
              </Button>
            ) : (
              <>
                <Button to="/home" shape="pill" className="px-6">
                  Go to Home
                </Button>
                <Button to="/explore" variant="outline" shape="pill">
                  <Map size={15} /> Explore
                </Button>
                <Button to="/log" variant="outline" shape="pill">
                  <Plus size={15} /> Log a Visit
                </Button>
              </>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="auth"
      aria-label="Sign up or log in to Brewed"
      className="mx-auto w-full max-w-[1160px] scroll-mt-24 border-t border-base-300 px-5 py-16 md:px-10 md:py-20"
    >
      <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-base-300 bg-base-200/55 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
        {/* Left editorial intro */}
        <div className="flex flex-col items-start gap-5 lg:col-span-6">
          {pendingDestination && (
            <p
              role="status"
              className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3.5 py-1.5 text-xs font-medium text-accent"
            >
              <Lock size={13} aria-hidden="true" />
              Sign in or create an account to continue to {pendingDestination}
            </p>
          )}

          <SectionLabel as="p">{isSignup ? "Start your diary" : "Welcome back"}</SectionLabel>

          <h2 className="font-display text-[32px] leading-[1.12] font-medium text-primary sm:text-[40px]">
            {isSignup ? (
              <>
                Create your free <em className="italic text-accent">café diary</em> in seconds.
              </>
            ) : (
              <>
                Pick up right where your <em className="italic text-accent">last cup</em> left off.
              </>
            )}
          </h2>

          <p className="max-w-md text-[16px] leading-relaxed text-secondary">
            {isSignup
              ? "Join Brewed to save your favorite neighborhood roasters, publish honest reviews, and keep a private log of every drink worth repeating."
              : "Log in to browse your saved cafés, check recent community reviews, and add today's visit to your trail."}
          </p>

          <ul className="mt-1 flex w-full flex-col gap-3">
            {perks.map(({ icon: Icon, title, description }) => (
              <li
                key={title}
                className="flex items-start gap-3.5 rounded-box border border-base-300/80 bg-surface/90 p-3.5"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                  <Icon size={16} />
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-primary">{title}</p>
                  <p className="mt-0.5 text-[13px] leading-snug text-secondary">{description}</p>
                </div>
              </li>
            ))}
          </ul>

          <div onClick={onLogoClick} className="mt-2 touch-manipulation select-none">
            <Logo size="lg" />
          </div>
        </div>

        {/* Right embedded Sign Up / Log In card */}
        <div className="flex justify-center lg:col-span-6 lg:justify-end">
          <div
            onAnimationEnd={() => setArriving(false)}
            className={`w-full max-w-[420px] rounded-3xl border border-base-300 bg-surface p-7 shadow-float${arriving ? " auth-card-arrive" : ""}`}
          >
            <AuthFormCard mode={authMode} onModeChange={onAuthModeChange} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default AuthSection;
