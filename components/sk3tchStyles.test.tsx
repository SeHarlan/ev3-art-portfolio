import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import WorkSelector, { Work } from "./WorkSelector";

// Sk3tch's bundle injects its CSS into <head> once and never removes it, so its
// class rules apply page-wide for the rest of the visit. Its CSS ships as string
// literals of rule text; GLSL shaders are strings with braces too, so skip them.
const bundle = readFileSync(join(process.cwd(), "public/sk3tch/app.js"), "utf8");
const cssTexts = Array.from(bundle.matchAll(/'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g))
  .map((m) => m[1] ?? m[2])
  .filter((s) => !/^\s*#version/.test(s) && /^\s*[^{};]+\{[^{}]*:[^{}]*\}/.test(s));

/** Class names used in selectors: rule bodies are dropped first, so values like `.7` or `url(a.png)` don't count. */
const selectorClasses = (css: string) =>
  Array.from(css.replace(/\{[^{}]*\}/g, "{}").matchAll(/\.(-?[_a-zA-Z][\w-]*)/g), (m) => m[1]);

const works: Work[] = [
  { id: "a", title: "dithered sky 11", thumb: "/a.jpg" },
  { id: "b", title: "DEGEN DOLLAR", thumb: "/b.jpg" },
];

test("SCOTT-1055: no class the work selector renders is styled by Sk3tch's page-wide CSS", () => {
  assert.ok(cssTexts.length > 0, "found Sk3tch's CSS in public/sk3tch/app.js");
  const sk3tchClasses = new Set(cssTexts.flatMap(selectorClasses));
  assert.ok(sk3tchClasses.has("p95-root"), "read Sk3tch's class selectors");

  const html = renderToStaticMarkup(<WorkSelector works={works} selectedId="b" onOpen={() => {}} />);
  const rendered = new Set(Array.from(html.matchAll(/class="([^"]*)"/g)).flatMap((m) => m[1].split(/\s+/)));
  const shared = Array.from(rendered).filter((c) => sk3tchClasses.has(c));
  assert.deepEqual(shared, [], "classes Sk3tch's CSS also styles");
});

test("SCOTT-1070: Sk3tch's View-menu theme items are hidden inside the portfolio", () => {
  // The bundle builds them as .p95-menu-item buttons with data-shell `theme-<key>`
  // in the View menu, then a separator before Full View.
  const start = bundle.indexOf('U(K, "warp")');
  const end = bundle.indexOf('"data-shell": "full-view"');
  assert.ok(start >= 0 && end > start, "found the View menu in public/sk3tch/app.js");
  const viewMenu = bundle.slice(start, end);
  assert.match(viewMenu, /"data-shell": `theme-\$\{/, "theme items keep data-shell theme-<key>");
  assert.match(bundle, /S\("button", "p95-menu-item"/, "menu items keep class p95-menu-item");
  assert.match(bundle, /S\("div", "p95-separator"\)/, "separators keep class p95-separator");

  const css = readFileSync(join(process.cwd(), "styles/globals.css"), "utf8");
  const selectors = Array.from(css.matchAll(/([^{}]*)\{\s*display:\s*none;\s*\}/g))
    .flatMap((m) => m[1].replace(/\/\*[\s\S]*?\*\//g, "").split(",").map((s) => s.trim()));
  assert.ok(selectors.includes("[data-sk3tch-host] .p95-menu-item[data-shell^='theme-']"), "hides theme items");
  assert.ok(
    selectors.includes("[data-sk3tch-host] .p95-menu-item[data-shell^='theme-'] + .p95-separator"),
    "hides the separator after them",
  );
});
