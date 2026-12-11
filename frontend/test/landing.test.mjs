import assert from "node:assert/strict";
import { after, afterEach, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { Window } from "happy-dom";

const browser = new Window({
  url: "http://localhost:5173",
  settings: {
    disableJavaScriptFileLoading: true,
    disableCSSFileLoading: true,
    handleDisabledFileLoadingAsSuccess: true,
  },
});

for (const name of [
  "window",
  "document",
  "navigator",
  "Element",
  "HTMLElement",
  "HTMLDialogElement",
  "Event",
  "MouseEvent",
  "FormData",
  "MutationObserver",
]) {
  Object.defineProperty(globalThis, name, {
    configurable: true,
    value: name === "window" ? browser : browser[name],
  });
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
globalThis.matchMedia = browser.matchMedia.bind(browser);

const React = await import("react");
const { act, createElement: h } = React;
const { createRoot } = await import("react-dom/client");
const { MemoryRouter, Route, Routes } = await import("react-router-dom");
const { createServer } = await import("vite");
const { default: react } = await import("@vitejs/plugin-react");

let vite, root, container;
let LandingPage, RequireAuth, AuthContext, ConfirmationProvider, api;

const frontendRoot = fileURLToPath(new URL("../", import.meta.url));
let apiCafes = [];

before(async () => {
  vite = await createServer({
    root: frontendRoot,
    configFile: false,
    plugins: [react()],
    server: { middlewareMode: true, watch: null },
    appType: "custom",
    logLevel: "error",
  });
  const load = (path) => vite.ssrLoadModule(`/src/${path}`);
  ({ default: LandingPage } = await load("pages/LandingPage.jsx"));
  ({ default: RequireAuth } = await load("components/layout/RequireAuth.jsx"));
  ({ AuthContext } = await load("context/authContext.js"));
  ({ default: ConfirmationProvider } = await load("context/ConfirmationProvider.jsx"));
  ({ default: api } = await load("lib/api.js"));

  api.defaults.adapter = async (config) => ({
    config,
    data: { cafes: apiCafes },
    status: 200,
    statusText: "OK",
    headers: {},
  });
});

after(async () => {
  await vite?.close();
  await browser.close();
});

afterEach(async () => {
  apiCafes = [];
  if (root) {
    await act(async () => root.unmount());
    root = null;
  }
  container?.remove();
  container = null;
});

async function renderApp(element, { initialEntries = ["/"] } = {}) {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root.render(
      h(
        MemoryRouter,
        { initialEntries },
        h(ConfirmationProvider, null, element),
      ),
    );
  });
}

async function click(el) {
  assert.ok(el, "Expected element to click");
  await act(async () => {
    el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
  });
}

test("LandingPage renders Brewed-consistent sections, links, and live API cafés when available", async () => {
  apiCafes = [
    { id: "live-1", name: "The Roastery House", area: "Poblacion, Makati", rating: 4.5, visits: 245, tags: ["Roastery"] },
  ];
  await renderApp(h(LandingPage));

  const text = container.textContent;
  assert.match(text, /Your personal café diary/i);
  assert.match(text, /Every cup deserves\s*to be remembered\./);
  assert.match(text, /Cafés worth the detour/);
  assert.match(text, /The Roastery House/);
  assert.match(text, /Three steps to remember every cup/);
  assert.match(text, /Publish Review/);
  assert.match(text, /Personal Diary/);
  assert.match(text, /Your next favorite corner table is waiting\./);
  assert.match(text, /© 2026 Webiverse Labs\. All rights reserved\./);

  const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
  assert.ok(hrefs.includes("/login"), "Expected Log In link to /login");
  assert.ok(hrefs.includes("/signup"), "Expected signup link to /signup");
  assert.ok(hrefs.includes("/explore"), "Expected Explore link to /explore");
  assert.ok(hrefs.includes("/cafes/live-1"), "Expected live café card link to /cafes/live-1");
  assert.ok(hrefs.includes("/privacy"), "Expected Privacy Policy link to /privacy");
  assert.ok(hrefs.includes("/terms"), "Expected Terms & Conditions link to /terms");
});

test("LandingPage interactive controls: hero stack cycling, map pins, LogTypePicker, saved cafés, and search", async () => {
  await renderApp(h(LandingPage));

  // Navbar click updates active location state
  const howItWorksLink = [...container.querySelectorAll('nav[aria-label="Primary"] a')].find(
    (a) => a.textContent.trim() === "How it works",
  );
  await click(howItWorksLink);
  assert.equal(howItWorksLink.getAttribute("aria-current"), "location");

  // Hero fanned stack cycling with directional animations
  assert.equal(container.querySelector("article h2")?.textContent, "Solstice Coffee");
  assert.equal(container.querySelector("article")?.getAttribute("data-animation"), "idle");

  // Clicking back-left card triggers left entrance animation
  const backLeftBtn = container.querySelector('button[aria-label="Bring Ssoluz Cafe & Studio visit log to front"]');
  await click(backLeftBtn);
  assert.equal(container.querySelector("article h2")?.textContent, "Ssoluz Cafe & Studio");
  assert.equal(container.querySelector("article")?.getAttribute("data-animation"), "hero-card-from-left");

  // Clicking front card itself cycles to the next card with right entrance animation
  await click(container.querySelector("article"));
  assert.equal(container.querySelector("article h2")?.textContent, "Solstice Coffee");
  assert.equal(container.querySelector("article")?.getAttribute("data-animation"), "hero-card-from-right");

  // Clicking Bookmark button inside front card toggles saved state without cycling the card
  const heroBookmark = container.querySelector('button[aria-label="Remove bookmark for Solstice Coffee"]');
  await click(heroBookmark);
  assert.equal(container.querySelector("article h2")?.textContent, "Solstice Coffee");
  assert.ok(container.querySelector('button[aria-label="Bookmark Solstice Coffee"]'));

  // Step 01 map pins
  const luciasPin = [...container.querySelectorAll("button")].find((b) => b.textContent.trim() === "Lucia's");
  await click(luciasPin);
  assert.match(container.textContent, /Noah's Square, Bagumbong · 0\.9 km away/);

  // Step 02 real LogTypePicker toggle (Publish Review <-> Personal Diary)
  const diaryRadio = [...container.querySelectorAll('button[role="radio"]')].find((b) =>
    b.textContent.includes("Personal Diary"),
  );
  await click(diaryRadio);
  assert.match(container.textContent, /Today · Private Diary/);
  assert.match(container.textContent, /V60 Ethiopia/);

  // Step 03 saved cafés toggle
  assert.match(container.textContent, /9 cafés saved/);
  const trailBtn = container.querySelector('button[aria-label="Remove Solstice Coffee in saved trail"]');
  await click(trailBtn);
  assert.match(container.textContent, /8 cafés saved/);

  // Inline search bar filters fallback curated cafés
  const searchInput = container.querySelector('input[type="search"]');
  const form = container.querySelector('form[role="search"]');
  const valueSetter = Object.getOwnPropertyDescriptor(browser.HTMLInputElement.prototype, "value").set;
  await act(async () => {
    valueSetter.call(searchInput, "Francisco");
    searchInput.dispatchEvent(new Event("input", { bubbles: true }));
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  });
  assert.match(container.textContent, /Showing 1 curated match for “Francisco”/);
});

test("Root / shows LandingPage immediately even while auth is loading or signed in, while /home requires auth", async () => {
  const buildRoutes = (authValue) =>
    h(
      AuthContext,
      { value: authValue },
      h(
        Routes,
        null,
        h(Route, { path: "/", element: h(LandingPage) }),
        h(Route, { path: "/login", element: h("div", { "data-testid": "login" }, "Login Screen") }),
        h(Route, {
          path: "/home",
          element: h(RequireAuth, null, h("div", { "data-testid": "home" }, "Signed-in Home")),
        }),
      ),
    );

  await renderApp(buildRoutes({ user: undefined, loading: true }), { initialEntries: ["/"] });
  assert.match(container.textContent, /Your personal café diary/i);
  assert.ok(container.querySelector('a[href="/signup"]'));

  await act(async () => root.unmount());
  root = null;
  container.remove();
  container = null;

  await renderApp(buildRoutes({ user: { id: "u1", role: "user" }, loading: false }), { initialEntries: ["/"] });
  assert.match(container.textContent, /Your personal café diary/i);
  assert.ok(container.querySelector('a[href="/home"]'));

  await act(async () => root.unmount());
  root = null;
  container.remove();
  container = null;

  await renderApp(buildRoutes({ user: null, loading: false }), { initialEntries: ["/home"] });
  assert.equal(container.querySelector('[data-testid="login"]')?.textContent, "Login Screen");
});
