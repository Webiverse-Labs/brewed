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
const guestAuth = {
  user: null,
  loading: false,
  login: async () => ({ id: "u1", name: "Ada Lovelace", role: "user" }),
  signup: async () => ({ id: "u1", name: "Ada Lovelace", role: "user" }),
  loginWithGoogle: async () => ({ user: { id: "u1", name: "Ada Lovelace", role: "user" }, isNew: false }),
};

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

async function renderApp(element, { initialEntries = ["/"], auth = guestAuth } = {}) {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root.render(
      h(
        MemoryRouter,
        { initialEntries },
        h(ConfirmationProvider, null, h(AuthContext, { value: auth }, element)),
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

async function fill(el, value) {
  assert.ok(el, "Expected input to fill");
  const valueSetter = Object.getOwnPropertyDescriptor(browser.HTMLInputElement.prototype, "value").set;
  await act(async () => {
    valueSetter.call(el, value);
    el.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

test("LandingPage embeds Sign Up / Log In directly below the hero and renders live API cafés", async () => {
  apiCafes = [
    { id: "live-1", name: "The Roastery House", area: "Poblacion, Makati", rating: 4.5, visits: 245, tags: ["Roastery"] },
  ];
  await renderApp(h(LandingPage));

  const sections = [...container.querySelectorAll("main > section")];
  assert.equal(sections[0]?.id, "discover", "Hero section should be first");
  assert.equal(sections[1]?.id, "auth", "Embedded auth section should be directly below hero");
  assert.equal(sections[2]?.id, "curated", "Curated cafés section should follow auth");

  const text = container.textContent;
  assert.match(text, /Your personal café diary/i);
  assert.match(text, /Every cup deserves\s*to be remembered\./);
  assert.match(text, /Create your free café diary in seconds\./);
  assert.match(text, /Popular Cafés/);
  assert.match(text, /The Roastery House/);
  assert.match(text, /Three steps to remember every cup/);
  assert.match(text, /Publish Review/);
  assert.match(text, /Personal Diary/);
  assert.match(text, /Your next favorite corner table is waiting\./);
  assert.match(text, /© 2026 Webiverse Labs\. All rights reserved\./);

  const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
  assert.ok(hrefs.includes("/cafes/live-1"), "Expected live café card link to /cafes/live-1");
  assert.ok(hrefs.includes("/privacy"), "Expected Privacy Policy link to /privacy");
  assert.ok(hrefs.includes("/terms"), "Expected Terms & Conditions link to /terms");
});

test("LandingPage interactive controls: navbar, embedded auth switch, hero stack animations, map pins, LogTypePicker, saved cafés, and search", async () => {
  await renderApp(h(LandingPage));

  // Navbar click updates active location state
  const howItWorksLink = [...container.querySelectorAll('nav[aria-label="Primary"] a')].find(
    (a) => a.textContent.trim() === "How it works",
  );
  await click(howItWorksLink);
  assert.equal(howItWorksLink.getAttribute("aria-current"), "location");

  // Navbar Log In button switches embedded auth section to Log In mode seamlessly
  const navLoginBtn = [...container.querySelectorAll("header button")].find((b) => b.textContent.trim() === "Log In");
  await click(navLoginBtn);
  const authSection = container.querySelector("#auth");
  assert.match(authSection.textContent, /Pick up right where your last cup left off\./);
  assert.ok(authSection.querySelector('a[href="/forgot-password"]'));

  // Navbar Start your diary button switches back to Sign Up mode
  const navSignupBtn = [...container.querySelectorAll("header button")].find(
    (b) => b.textContent.trim() === "Start your diary",
  );
  await click(navSignupBtn);
  assert.match(authSection.textContent, /Create your free café diary in seconds\./);
  assert.ok(authSection.querySelector('input[name="confirmPassword"]'));

  // Hero fanned stack cycling with directional animations
  assert.equal(container.querySelector("article h2")?.textContent, "Solstice Coffee");
  assert.equal(container.querySelector("article")?.getAttribute("data-animation"), "idle");

  const backLeftBtn = container.querySelector('button[aria-label="Bring Ssoluz Cafe & Studio visit log to front"]');
  await click(backLeftBtn);
  assert.equal(container.querySelector("article h2")?.textContent, "Ssoluz Cafe & Studio");
  assert.equal(container.querySelector("article")?.getAttribute("data-animation"), "hero-card-from-left");

  await click(container.querySelector("article"));
  assert.equal(container.querySelector("article h2")?.textContent, "Solstice Coffee");
  assert.equal(container.querySelector("article")?.getAttribute("data-animation"), "hero-card-from-right");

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
  await fill(searchInput, "Francisco");
  await act(async () => {
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  });
  assert.match(container.textContent, /Showing 1 popular match for “Francisco”/);
});

test("Protected routes redirect to landing page auth section in Log In mode, and signing in continues to destination", async () => {
  const logins = [];
  const auth = {
    ...guestAuth,
    login: async (email, password) => {
      logins.push({ email, password });
      return { id: "u1", name: "Ada Lovelace", role: "user" };
    },
  };

  const routes = h(
    Routes,
    null,
    h(Route, { path: "/", element: h(LandingPage) }),
    h(Route, {
      path: "/home",
      element: h(RequireAuth, null, h("div", { "data-testid": "home" }, "Signed-in Home")),
    }),
    h(Route, {
      path: "/explore",
      element: h("div", { "data-testid": "explore" }, "Explore Destination"),
    }),
  );

  // Logged-out visitor hitting /home is sent to /?auth=login#auth with Log In tab active
  await renderApp(routes, { initialEntries: ["/home"], auth });
  const authSection = container.querySelector("#auth");
  assert.ok(authSection, "Expected LandingPage auth section after RequireAuth redirect");
  assert.match(authSection.textContent, /Pick up right where your last cup left off\./);

  // Submitting Log In from the embedded card calls login
  await fill(authSection.querySelector('input[name="email"]'), "ada@example.com");
  await fill(authSection.querySelector('input[name="password"]'), "secret123");
  await act(async () => {
    authSection.querySelector("form").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  });
  assert.deepEqual(logins, [{ email: "ada@example.com", password: "secret123" }]);
});

test("Root / shows LandingPage when logged out or loading, and redirects signed-in users to /home or /admin", async () => {
  const routes = h(
    Routes,
    null,
    h(Route, { path: "/", element: h(LandingPage) }),
    h(Route, { path: "/home", element: h("div", { "data-testid": "home" }, "Signed-in Home") }),
    h(Route, { path: "/admin", element: h("div", { "data-testid": "admin" }, "Admin Dashboard") }),
  );

  await renderApp(routes, { initialEntries: ["/"], auth: { ...guestAuth, user: undefined, loading: true } });
  assert.match(container.textContent, /Your personal café diary/i);
  assert.ok(container.querySelector("#auth form"), "Expected embedded auth form immediately on load");

  await act(async () => root.unmount());
  root = null;
  container.remove();
  container = null;

  await renderApp(routes, {
    initialEntries: ["/"],
    auth: { ...guestAuth, user: { id: "u1", name: "Margot Chen", role: "user" }, loading: false },
  });
  assert.equal(container.querySelector('[data-testid="home"]')?.textContent, "Signed-in Home");
  assert.equal(container.querySelector("#auth"), null);

  await act(async () => root.unmount());
  root = null;
  container.remove();
  container = null;

  await renderApp(routes, {
    initialEntries: ["/"],
    auth: { ...guestAuth, user: { id: "a1", name: "Admin", role: "admin" }, loading: false },
  });
  assert.equal(container.querySelector('[data-testid="admin"]')?.textContent, "Admin Dashboard");
});
