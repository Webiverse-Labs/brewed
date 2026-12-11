import assert from "node:assert/strict";
import { stat } from "node:fs/promises";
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
let LandingPage, RequireAuth, AuthContext, ConfirmationProvider;

const frontendRoot = fileURLToPath(new URL("../", import.meta.url));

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
});

after(async () => {
  await vite?.close();
  await browser.close();
});

afterEach(async () => {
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

test("LandingPage renders all sections, links, and non-empty local SVG assets", async () => {
  await renderApp(h(LandingPage));

  const text = container.textContent;
  assert.match(text, /YOUR PERSONAL CAFÉ DIARY/);
  assert.match(text, /Every cup deserves\s*to be remembered\./);
  assert.match(text, /Cafés worth the detour/);
  assert.match(text, /Three steps to remember every cup/);
  assert.match(text, /Your next favorite\s*corner table is waiting\./);
  assert.match(text, /© 2026 Webiverse Labs\. All rights reserved\./);

  const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
  assert.ok(hrefs.includes("/login"), "Expected Sign in link to /login");
  assert.ok(hrefs.includes("/signup"), "Expected signup link to /signup");
  assert.ok(hrefs.includes("/explore"), "Expected Explore link to /explore");
  assert.ok(hrefs.includes("/privacy"), "Expected Privacy Policy link to /privacy");
  assert.ok(hrefs.includes("/terms"), "Expected Terms & Conditions link to /terms");

  const imgs = [...container.querySelectorAll("img")];
  assert.ok(imgs.length >= 20, `Expected at least 20 static SVG img slots, got ${imgs.length}`);

  const checkedPaths = new Set();
  for (const img of imgs) {
    const src = img.getAttribute("src") ?? "";
    assert.ok(!src.includes("figma.com"), `Found temporary Figma URL in src: ${src}`);
    assert.ok(src.startsWith("/src/assets/landing/") || src.startsWith("data:image/svg+xml"), `Unexpected asset src: ${src}`);
    if (src.startsWith("/src/assets/landing/") && !checkedPaths.has(src)) {
      checkedPaths.add(src);
      const diskPath = fileURLToPath(new URL(`..${src}`, import.meta.url));
      const info = await stat(diskPath);
      assert.ok(info.size > 0, `Asset file is empty: ${diskPath}`);
    }
  }
});

test("LandingPage interactive controls: hero stack cycling, map pins, visit logger, saved trail, and search", async () => {
  await renderApp(h(LandingPage));

  assert.equal(container.querySelector("article h2")?.textContent, "Solstice Coffee");
  const backLeftBtn = container.querySelector('button[aria-label="Bring Ssoluz Cafe & Studio visit log to front"]');
  await click(backLeftBtn);
  assert.equal(container.querySelector("article h2")?.textContent, "Ssoluz Cafe & Studio");

  const luciasPin = [...container.querySelectorAll("button")].find((b) => b.textContent.trim() === "Lucia's");
  await click(luciasPin);
  assert.match(container.textContent, /4\.8 beans · 0\.9 km away/);

  const homeBrewBtn = [...container.querySelectorAll("button")].find((b) => b.textContent.includes("Home Brew"));
  await click(homeBrewBtn);
  assert.match(container.textContent, /HOME BREW BAR/);
  assert.match(container.textContent, /₱150/);

  const cafeVisitBtn = [...container.querySelectorAll("button")].find((b) => b.textContent.includes("Café Visit"));
  await click(cafeVisitBtn);
  assert.match(container.textContent, /SOLSTICE COFFEE/);
  assert.match(container.textContent, /₱540/);

  assert.match(container.textContent, /9 cafés saved/);
  const trailBtn = container.querySelector('button[aria-label="Remove Solstice Coffee in saved trail"]');
  await click(trailBtn);
  assert.match(container.textContent, /8 cafés saved/);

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

  // Even while auth is still loading, / renders the landing page immediately without a spinner
  await renderApp(buildRoutes({ user: undefined, loading: true }), { initialEntries: ["/"] });
  assert.match(container.textContent, /YOUR PERSONAL CAFÉ DIARY/);
  assert.ok(container.querySelector('a[href="/signup"]'));

  await act(async () => root.unmount());
  root = null;
  container.remove();
  container = null;

  // Signed-in users visiting / still see the landing page first, with a direct link to /home
  await renderApp(buildRoutes({ user: { id: "u1", role: "user" }, loading: false }), { initialEntries: ["/"] });
  assert.match(container.textContent, /YOUR PERSONAL CAFÉ DIARY/);
  assert.ok(container.querySelector('a[href="/home"]'));

  await act(async () => root.unmount());
  root = null;
  container.remove();
  container = null;

  // Logged-out visitors trying to access /home are redirected to /login
  await renderApp(buildRoutes({ user: null, loading: false }), { initialEntries: ["/home"] });
  assert.equal(container.querySelector('[data-testid="login"]')?.textContent, "Login Screen");
});
