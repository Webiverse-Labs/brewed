import { useEffect, useState } from "react";
import AuthFormCard from "../auth/AuthFormCard.jsx";
import CoffeeBean from "../ui/CoffeeBean.jsx";
import SectionLabel from "../ui/SectionLabel.jsx";

function AuthSection({ authMode, onAuthModeChange, focusTick = 0 }) {
  const [arriving, setArriving] = useState(false);
  const isSignup = authMode === "signup";

  useEffect(() => {
    if (focusTick <= 0) return;
    const frame = window.requestAnimationFrame(() => setArriving(true));
    return () => window.cancelAnimationFrame(frame);
  }, [focusTick]);

  return (
    <section
      id="auth"
      aria-label="Sign up or log in to Brewed"
      className="mx-auto w-full max-w-[1160px] scroll-mt-24 border-t border-base-300 px-5 py-16 md:px-10 md:py-20"
    >
      <div className="relative grid grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl border border-base-300 bg-base-200/55 p-7 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:px-14 lg:py-14">
        {/* Subtle paper-stationery coffee watermark & cup rings for warmth without clutter */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -bottom-24 -left-20 size-80 rounded-full bg-[radial-gradient(circle,rgba(200,109,81,0.09)_0%,transparent_70%)]" />
          <div className="absolute -bottom-28 -left-16 size-72 rounded-full border border-primary/[0.06]" />
          <div className="absolute -bottom-16 left-8 size-48 rounded-full border border-dashed border-primary/[0.07]" />
          <CoffeeBean
            size={180}
            filled={false}
            className="absolute -bottom-10 left-10 -rotate-20 text-primary/[0.05]"
          />
        </div>

        {/* Left minimal editorial intro */}
        <div className="relative z-10 flex flex-col items-start gap-5 lg:col-span-6">
          <SectionLabel as="p">{isSignup ? "Start your diary" : "Welcome back"}</SectionLabel>

          <h2 className="font-display text-[34px] leading-[1.1] font-medium text-primary sm:text-[44px]">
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
              ? "Save favorite neighborhood roasters, publish honest reviews, and keep a private log of every drink worth repeating."
              : "Log in to browse your saved cafés, check recent community reviews, and add today's visit to your trail."}
          </p>
        </div>

        {/* Right embedded Sign Up / Log In card */}
        <div className="relative z-10 flex justify-center lg:col-span-6 lg:justify-end">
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
