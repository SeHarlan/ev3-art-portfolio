import "../testAlias";
import assert from "node:assert/strict";
import { join } from "node:path";
import { test } from "node:test";
import { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { imageConfigDefault } from "next/dist/shared/lib/image-config";
import { ImageConfigContext } from "next/dist/shared/lib/image-config-context.shared-runtime";
import { ZEUMS, ZeumsItem, ZeumsKey } from "../../data/zeums";
import { WINDOWS } from "../../data/windows";
import { WindowsContext, activeWindowOf, initContext, wallpaperWindowOf } from "../../context/WindowsProvider";
import MediaWindow, { WorkMedia } from "../MediaWindow";
import Window from "../Window";
import { iconSize } from "../Wallpaper";
import useDragResize, { Aspect, Edge, Position, Size, fitAspect, resizeFromEdge } from "../../hooks/useDragResize";
import usePieceFocus from "../../hooks/usePieceFocus";
import DUETWindow from "./DUET";
import { DEFAULT_GROUP_BY, groupsFor } from "../../data/groups";
import { PIECES } from "../../data/pieces";
import { workPathOf } from "../../data/works";
import FindWindow from "./Find";
import FolderWindow from "./Folder";
import HomeWindow, { WAITS, renderWelcome } from "./Home";
import SettingsWindow from "./Settings";
import InTheBeginningWindow from "./InTheBeginning";
import MaurerWindow from "./Maurer";
import NoiseWindow from "./Noise";
import OnBeingHumanWindow from "./OnBeingHuman";
import R3MIXWindow from "./R3MIX";
import RememberWindow from "./Remember";
import SeedDropdown from "../SeedDropdown";
import STEV3Window from "./STEV3";
import Sk3tchWindow from "./Sk3tch";
import SomeDaysWindow from "./SomeDays";
import TechtonicWindow, { techtonicSrc } from "./Techtonic";
import Desktop from "../Desktop";

// next/image reads the app's image config from the build; give the test render the same config.
// eslint-disable-next-line @typescript-eslint/no-var-requires
const imageConfig = { ...imageConfigDefault, ...require(join(process.cwd(), "next.config.js")).images };
const html = (el: ReactElement) =>
  renderToStaticMarkup(<ImageConfigContext.Provider value={imageConfig}>{el}</ImageConfigContext.Provider>);
// A menu item renders its first letter underlined, then the rest of its label (then any dropdown).
const menuLabels = (markup: string) =>
  Array.from(markup.matchAll(/<button [^>]*class="ev3-menu-item[^"]*"[^>]*><span class="underline">(.)<\/span>([^<]*)/g), (m) => m[1] + m[2]);

const windows: Record<string, () => string> = {
  "Tune Out (gallery)": () => html(<MediaWindow windowKey="Tune Out" data={ZEUMS.TUNEOUT} />),
  "CEASEFIRE (single)": () => html(<MediaWindow windowKey="CEASEFIRE" data={ZEUMS.CEASEFIRE} />),
  "remember.exe": () => html(<RememberWindow />),
  R3MIX: () => html(<R3MIXWindow />),
  "3xGP": () => html(<STEV3Window />),
  "on being human": () => html(<OnBeingHumanWindow />),
  DUET: () => html(<DUETWindow />),
  "it's just noise": () => html(<NoiseWindow />),
  "Maurer Expanse": () => html(<MaurerWindow />),
  ITB: () => html(<InTheBeginningWindow />),
  "some days": () => html(<SomeDaysWindow />),
  Techtonic: () => html(<TechtonicWindow />),
};
// A window showing just this work, open.
const singleWork = (work: ZeumsItem) => html(<MediaWindow windowKey="CEASEFIRE" data={{ ...ZEUMS.CEASEFIRE, items: [work] }} />);
// The open work's <img> when a single image work is shown (the Window's own icon is an <img> too).
const workImage = (work: ZeumsItem) => singleWork(work).match(/<img [^>]*>/g)?.find((tag) => tag.includes(`alt="${work.title}"`));
const selectorWindows = ["Tune Out (gallery)", "remember.exe", "R3MIX", "3xGP", "on being human"];

test("B2: the content box's scroll wrapper is positioned, so absolutely placed content sits inside the inset bevel instead of covering it", () => {
  const markup = windows["CEASEFIRE (single)"]();
  const wrapper = markup.match(/<div class="classic-inset[^"]*"[^>]*><div class="([^"]*)"/);
  assert.ok(wrapper, "a classic-inset content box with a wrapper div");
  assert.match(wrapper![1], /(^| )relative( |$)/, `wrapper classes: ${wrapper![1]}`);
});

test("B3: an open work's video shows the shared pulsing loading... until it can play", () => {
  const markup = windows["CEASEFIRE (single)"]();
  assert.ok(/<video /.test(markup), "CEASEFIRE renders its video");
  assert.ok(/class="[^"]*animate-pulse[^"]*"[^>]*>loading\.\.\.</.test(markup), "a pulsing loading... is shown");
});

test("every video work loops by default: CEASEFIRE, A Flower Blooms in Autumn, Exaltation of Isaac", () => {
  for (const key of ["CEASEFIRE", "FLOWER", "ISAAC"] as ZeumsKey[]) {
    const markup = html(<MediaWindow windowKey={key} data={{ ...ZEUMS[key], items: [ZEUMS[key].items[0]] }} />);
    const video = markup.match(/<video [^>]*>/)?.[0];
    assert.ok(video, `${key} renders its video`);
    assert.match(video!, / loop=""/, `${key}: ${video}`);
  }
});

test("B4: every selector window's menu says Select Piece, never Choose <x>", () => {
  for (const name of selectorWindows) {
    const labels = menuLabels(windows[name]());
    assert.ok(labels.includes("Select Piece"), `${name}: ${labels.join(", ")}`);
    assert.ok(!labels.some((l) => l.startsWith("Choose")), `${name}: ${labels.join(", ")}`);
  }
});

test("B5: every window's menu runs Select Piece, Seed, Refresh, Purchase/Mint, About, skipping what it lacks, with About last", () => {
  const order = ["Select Piece", "Seed", "Refresh", "Purchase", "Mint", "About"];
  for (const [name, render] of Object.entries(windows)) {
    const all = menuLabels(render());
    const labels = all.filter((l) => order.includes(l));
    const sorted = [...labels].sort((a, b) => order.indexOf(a) - order.indexOf(b));
    assert.deepEqual(labels, sorted, `${name}: ${all.join(", ")}`);
    if (all.includes("About")) assert.equal(all[all.length - 1], "About", `${name}: ${all.join(", ")}`);
  }
});

test("only generative art gets Refresh: a video or image work's menu has none, an HTML piece's does", () => {
  for (const [name, markup] of [
    ["CEASEFIRE (video)", windows["CEASEFIRE (single)"]()],
    ["some days (video)", windows["some days"]()],
    ["Seasons (image)", singleWork(ZEUMS.SEASONS.items[0])],
  ]) {
    const labels = menuLabels(markup);
    assert.ok(!labels.includes("Refresh"), `${name}: ${labels.join(", ")}`);
  }
  const progress = menuLabels(html(<MediaWindow windowKey="Progress" data={ZEUMS.PROGRESS} />));
  assert.ok(progress.includes("Refresh"), `Progress (html): ${progress.join(", ")}`);
});

test("B6: some days shows its zeums video from the Blob store, not the interactive sketch", () => {
  const markup = windows["some days"]();
  const video = markup.match(/<video [^>]*>/)?.[0];
  assert.ok(video, "some days renders a video");
  assert.ok(/src="https:\/\/k4xw43ajr4eh6re3\.public\.blob\.vercel-storage\.com\/somedays\/[^"]+\.mp4"/.test(video!), `video: ${video}`);
});

test("B7: an open work's video stays transparent until it's ready, so no buffering frames show", () => {
  const video = windows["CEASEFIRE (single)"]().match(/<video [^>]*>/)?.[0];
  assert.ok(video, "CEASEFIRE renders its video");
  assert.match(video!, /class="[^"]*\bopacity-0\b/, `video: ${video}`);
});

test("B8: a Win95 Play button with a play icon, shown only once the video is ready", () => {
  let PlayButton: ((props: { onClick: () => void }) => ReactElement) | undefined;
  try {
    PlayButton = require("../PlayButton").default;
  } catch {
    PlayButton = undefined;
  }
  assert.ok(PlayButton, "components/PlayButton exists");
  const Button = PlayButton;
  const button = html(<Button onClick={() => {}} />);
  assert.match(button, /<button [^>]*class="[^"]*\bclassic-button\b/, button);
  assert.match(button, /<svg[^>]*>.*<\/svg>.*Play/, button);
  assert.ok(!/>Play</.test(windows["CEASEFIRE (single)"]()), "no Play button before the video is ready");
});

test("F7: a work's image or video that isn't ready yet takes no clicks, so clicking loading... can't play the hidden video", () => {
  const video = windows["CEASEFIRE (single)"]().match(/<video [^>]*>/)?.[0];
  assert.ok(video, "CEASEFIRE renders its video");
  assert.match(video!, /class="[^"]*\bpointer-events-none\b/, `video: ${video}`);
  const image = workImage(ZEUMS.SEASONS.items[0]);
  assert.ok(image, "a single image work renders its image");
  assert.match(image!, /class="[^"]*\bpointer-events-none\b/, `image: ${image}`);
});

test("F9: a work's video that isn't ready yet takes no keyboard focus, so Tab and Space can't play it hidden", () => {
  const video = windows["CEASEFIRE (single)"]().match(/<video [^>]*>/)?.[0];
  assert.ok(video, "CEASEFIRE renders its video");
  assert.match(video!, /\btabindex="-1"/, `video: ${video}`);
});

test("F3: Find's Randomize button takes clicks while Find isn't the active window, so each click opens a work", () => {
  // An inactive window's content wrapper is pointer-events-none; Randomize opens a work on top, so Find is inactive.
  const button = html(<FindWindow />).match(/<button [^>]*class="([^"]*)"[^>]*><span>Randomize<\/span>/);
  assert.ok(button, "Find renders a Randomize button");
  assert.ok(button![1].split(" ").includes("pointer-events-auto"), `button classes: ${button![1]}`);
});

test("F4: Find's Randomize sits left of where every work opens, so the work it opens can't cover it", () => {
  // A window's markup starts with its own style; React writes left:0 for 0.
  const left = (markup: string) => Number(markup.match(/^<div [^>]*style="[^"]*left:(\d+)/)![1]);
  const works = [
    ...Object.values(windows).map((render) => render()),
    ...(Object.keys(ZEUMS) as ZeumsKey[]).map((key) => html(<MediaWindow windowKey={WINDOWS[key]} data={ZEUMS[key]} />)),
    html(<Sk3tchWindow />),
  ];
  const find = html(<FindWindow />);
  const workLeft = Math.min(...works.map(left));
  assert.ok(left(find) < workLeft, `Find left ${left(find)}, leftmost work ${workLeft}`);
  assert.ok(find.indexOf("<span>Randomize</span>") < find.indexOf("<input"), "Randomize comes before the Search field");
});

test("SCOTT-995 B7: Find's search field is labeled Search, not Named", () => {
  const label = html(<FindWindow />).match(/<label [^>]*>(.*?)<\/label>/)![1].replace(/<[^>]+>/g, "");
  assert.equal(label, "Search:");
});

test("a selector window draws one inset around its white well: the window's content box adds none", () => {
  const shown = {
    Find: html(<FindWindow />),
    Folder: html(<FolderWindow group={groupsFor("year")[0]} />),
    ...Object.fromEntries(selectorWindows.map((name) => [name, windows[name]()])),
  };
  for (const [name, markup] of Object.entries(shown)) {
    // WorkSelector's well; a window not opening on its selector shows a work instead.
    if (!markup.includes('class="classic-inset p95-field flex-initial')) continue;
    assert.ok(!/class="classic-inset bg-white/.test(markup), `${name}: content box is inset too`);
  }
  assert.ok(shown.Find.includes('class="classic-inset p95-field flex-initial'), "Find shows its selector");
  assert.ok(shown.Folder.includes('class="classic-inset p95-field flex-initial'), "a folder shows its selector");
});

const media = (item: ZeumsItem, fullRes: boolean) =>
  html(<WorkMedia item={item} fullRes={fullRes} ready={false} onReady={() => {}} onPlaying={() => {}} videoRef={null} />);
const srcOf = (tag: string) => tag.match(/\bsrc="([^"]*)"/)?.[1].replace(/&amp;/g, "&");

test("SCOTT-987: an image work loads its Blob original through /_next/image at quality 90, and Full Res shows the original", () => {
  const work = ZEUMS.SEASONS.items[0];
  const optimized = srcOf(media(work, false).match(/<img [^>]*>/)![0])!;
  assert.ok(optimized.startsWith(`/_next/image?url=${encodeURIComponent(work.src)}&`), `src: ${optimized}`);
  assert.match(optimized, /&q=90$/, `src: ${optimized}`);
  assert.equal(srcOf(media(work, true).match(/<img [^>]*>/)![0]), work.src);
});

test("SCOTT-987: a video work plays its display copy, and Full Res plays the original", () => {
  const work: ZeumsItem = { ...ZEUMS.CEASEFIRE.items[0], display: "https://k4xw43ajr4eh6re3.public.blob.vercel-storage.com/ceasefire/display/x.mp4" };
  assert.equal(srcOf(media(work, false).match(/<video [^>]*>/)![0]), work.display);
  assert.equal(srcOf(media(work, true).match(/<video [^>]*>/)![0]), work.src);
  const original: ZeumsItem = { ...work, display: undefined };
  assert.equal(srcOf(media(original, false).match(/<video [^>]*>/)![0]), original.src);
});

// The labels of the About page's buttons, in order.
const aboutButtons = (markup: string) =>
  Array.from(markup.matchAll(/<button class="classic-button[^"]*"><span>([^<]*)<\/span><\/button>/g), (m) => m[1]);

test("SCOTT-987: image works and videos with a display copy have a Full Res button right of Go back on About, not in the menu; other videos and HTML pieces don't", () => {
  const ceasefire = windows["CEASEFIRE (single)"]();
  assert.deepEqual(aboutButtons(ceasefire), ["Go back", "Full Res"]);
  const image = singleWork(ZEUMS.SEASONS.items[0]);
  assert.deepEqual(aboutButtons(image), ["Go back", "Full Res"]);
  for (const markup of [ceasefire, image]) {
    const labels = menuLabels(markup);
    assert.ok(!labels.includes("Full Res") && !labels.includes("Optimized"), labels.join(", "));
  }
  // some days has no display copy, so its original is all there is.
  assert.deepEqual(aboutButtons(windows["some days"]()), ["Go back"]);
  assert.deepEqual(aboutButtons(html(<MediaWindow windowKey="Progress" data={ZEUMS.PROGRESS} />)), ["Go back"]);
});

test("SCOTT-987: the title-bar icon is requested at its 16px display size", () => {
  const icon = windows["CEASEFIRE (single)"]().match(/<img [^>]*>/g)?.find((tag) => tag.includes("w-4 h-4"));
  assert.ok(icon, "no title-bar icon");
  assert.match(icon, /\bwidth="16"/, icon);
  assert.match(icon, /\bheight="16"/, icon);
});

test("SCOTT-1055: closing the top window makes the next open window down active", () => {
  const order = ["Welcome", "2026", "Sk3tch"];
  assert.equal(activeWindowOf(order, { Welcome: true, "2026": true, Sk3tch: false }, {}), "2026");
});

test("SCOTT-1055: minimizing the top window makes the next open window down active", () => {
  const order = ["Welcome", "2026"];
  assert.equal(activeWindowOf(order, { Welcome: true, "2026": true }, { "2026": true }), "Welcome");
});

test("SCOTT-1055: with every window closed, none is active", () => {
  assert.equal(activeWindowOf(["Welcome", "2026"], { Welcome: false, "2026": false }, {}), undefined);
});

test("SCOTT-1055: a minimized window is inert, so none of its content takes the pointer or Tab focus", () => {
  const minimized = { [WINDOWS.FIND]: true };
  const context = {
    ...initContext,
    orderState: [[WINDOWS.FIND], () => null] as [string[], () => null],
    minimizedState: [minimized, () => null] as [typeof minimized, () => null],
    openState: [{ [WINDOWS.FIND]: true }, () => null] as [typeof minimized, () => null],
    ready: true,
  };
  const markup = html(<WindowsContext.Provider value={context}><FindWindow /></WindowsContext.Provider>);
  const container = markup.match(/^<div [^>]*>/)![0];
  assert.match(container, /\binert=""/, container);
});

test("SCOTT-1055 F4: focus inside the window already on top changes no order state, so a refocusing field can't loop renders", () => {
  const orders: string[][] = [];
  const context = {
    ...initContext,
    orderState: [[WINDOWS.FIND, WINDOWS.MAURER], (order: string[]) => { orders.push(order) }] as [string[], () => null],
    minimizedState: [{}, () => null] as [Record<string, boolean>, () => null],
    openState: [{ [WINDOWS.FIND]: true, [WINDOWS.MAURER]: true }, () => null] as [Record<string, boolean>, () => null],
    activeWindow: WINDOWS.MAURER,
    ready: true,
  };
  // Call Window as a function inside a render to reach its container's focus handler.
  let container: ReactElement | undefined;
  const Probe = () => {
    container = Window({ windowKey: WINDOWS.MAURER, children: null }) as ReactElement;
    return null;
  };
  html(<WindowsContext.Provider value={context}><Probe /></WindowsContext.Provider>);
  container!.props.onFocusCapture({ target: { closest: () => null } });
  assert.deepEqual(orders, []);
});

test("SCOTT-1077: a pointerdown or focus on a window's close button doesn't bring the window to the top first", () => {
  const orders: string[][] = [];
  const context = {
    ...initContext,
    orderState: [[WINDOWS.MAURER, WINDOWS.FIND], (order: string[]) => { orders.push(order) }] as [string[], () => null],
    minimizedState: [{}, () => null] as [Record<string, boolean>, () => null],
    openState: [{ [WINDOWS.FIND]: true, [WINDOWS.MAURER]: true }, () => null] as [Record<string, boolean>, () => null],
    activeWindow: WINDOWS.FIND,
    ready: true,
  };
  let container: ReactElement | undefined;
  const Probe = () => {
    container = Window({ windowKey: WINDOWS.MAURER, children: null }) as ReactElement;
    return null;
  };
  html(<WindowsContext.Provider value={context}><Probe /></WindowsContext.Provider>);
  // A target inside the close button, and one anywhere else in the window.
  const inClose = { closest: () => ({}) };
  const elsewhere = { closest: () => null };

  container!.props.onPointerDownCapture({ target: inClose });
  container!.props.onFocusCapture({ target: inClose });
  assert.deepEqual(orders, []);
  // Anywhere else in the window still brings it to the top.
  container!.props.onPointerDownCapture({ target: elsewhere });
  assert.deepEqual(orders, [[WINDOWS.FIND, WINDOWS.MAURER]]);
});

test("SCOTT-1077: the wallpaper's window is the topmost open one, minimized or not, while the active window skips minimized ones", () => {
  const order = ["Welcome", "2026", "Sk3tch"];
  const open = { Welcome: true, "2026": true, Sk3tch: false };
  // With "2026" minimized, it stays the wallpaper's window; keys and the highlight move on to Welcome.
  assert.equal(wallpaperWindowOf(order, open), "2026");
  assert.equal(activeWindowOf(order, open, { "2026": true }), "Welcome");
  assert.equal(wallpaperWindowOf(order, { Welcome: false, "2026": false }), undefined);
});

test("SCOTT-1077: the wallpaper icon is the largest whole-number scale of its pixels that fits 80% of the desktop, and shrinks when larger", () => {
  // 32 px on 762x700: 80% is 609.6x560, so 17x (19x would fit the width alone).
  assert.deepEqual(iconSize(32, 32, 762, 700), [32 * 17, 32 * 17]);
  // A wide icon is held by the narrower fit: 1024/48 = 21.3, 640/32 = 20.
  assert.deepEqual(iconSize(48, 32, 1280, 800), [48 * 20, 32 * 20]);
  // Larger than 80%: shrinks to fit, not floored to 0.
  assert.deepEqual(iconSize(1000, 1000, 1280, 800), [640, 640]);
});

test("SCOTT-1055 F5: a piece that loads in a background window doesn't take focus, so it can't pull its window back on top", () => {
  const context = {
    ...initContext,
    orderState: [[WINDOWS.MAURER, WINDOWS.FIND], () => null] as [string[], () => null],
    minimizedState: [{}, () => null] as [Record<string, boolean>, () => null],
    openState: [{ [WINDOWS.FIND]: true, [WINDOWS.MAURER]: true }, () => null] as [Record<string, boolean>, () => null],
    activeWindow: WINDOWS.FIND,
    ready: true,
  };
  let piece: ReturnType<typeof usePieceFocus> | undefined;
  const Probe = () => {
    piece = usePieceFocus(WINDOWS.MAURER, true);
    return null;
  };
  html(<WindowsContext.Provider value={context}><Probe /></WindowsContext.Provider>);
  const focused: string[] = [];
  piece!.iframeRef.current = {
    focus: () => focused.push("iframe"),
    contentWindow: { focus: () => focused.push("contentWindow") },
  } as unknown as HTMLIFrameElement;
  piece!.focusPiece();
  assert.deepEqual(focused, []);
});

test("SCOTT-1055 A1: an open Seed field takes focus once when it opens, not again on each re-render, so a click on another window isn't undone", () => {
  // renderToStaticMarkup runs no effects: record them, then replay them by React's rule
  // (an effect runs again when it has no dependency list or one of its dependencies changed).
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const react = require("react");
  const realUseEffect = react.useEffect;
  const renderOnce = (field: { focus: () => void; blur: () => void }) => {
    const effects: { run: () => void | (() => void); deps?: unknown[] }[] = [];
    let tree: ReactElement | undefined;
    const Probe = () => {
      tree = SeedDropdown({ seedOpen: true, setSeedOpen: () => null, onUseSeed: () => null }) as ReactElement;
      return null;
    };
    react.useEffect = (run: () => void | (() => void), deps?: unknown[]) => { effects.push({ run, deps }) };
    try {
      html(<Probe />);
    } finally {
      react.useEffect = realUseEffect;
    }
    const attach = (el: unknown): void => {
      if (!el || typeof el !== "object") return;
      if (Array.isArray(el)) return el.forEach(attach);
      const node = el as ReactElement & { ref?: (v: unknown) => void };
      if (node.type === "input" && typeof node.ref === "function") node.ref(field);
      attach(node.props?.children);
    };
    attach(tree);
    return effects;
  };
  let focuses = 0;
  const field = { focus: () => { focuses++ }, blur: () => null };
  const first = renderOnce(field);
  const cleanups = first.map((e) => e.run());
  const second = renderOnce(field);
  second.forEach((e, i) => {
    const before = first[i].deps;
    const changed = !e.deps || !before || e.deps.some((d, j) => !Object.is(d, before[j]));
    if (!changed) return;
    const cleanup = cleanups[i];
    if (typeof cleanup === "function") cleanup();
    e.run();
  });
  assert.equal(focuses, 1);
});

test("SCOTT-1057: a window opened with a piece shows that piece, never its selector, for each multi-piece window", () => {
  const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const zeumsKey = (name: string) => (Object.keys(ZEUMS) as ZeumsKey[]).find((key) => WINDOWS[key] === name);
  const element = (name: string): ReactElement => {
    if (name === WINDOWS.R3MIX) return <R3MIXWindow />;
    if (name === WINDOWS.GP) return <STEV3Window />;
    if (name === WINDOWS.OBH) return <OnBeingHumanWindow />;
    if (name === WINDOWS.REMEMBER) return <RememberWindow />;
    return <MediaWindow windowKey={name} data={ZEUMS[zeumsKey(name)!]} />;
  };
  // What the open piece draws: a p5 sketch renders client-side only, so its shown sketch layer stands in.
  const pieceShown = (name: string, id: string, markup: string) => {
    if (name === WINDOWS.R3MIX || name === WINDOWS.GP) return /class="w-full h-full duration-200 opacity-100"/.test(markup);
    if (name === WINDOWS.OBH) return markup.includes(`src="/obh/${id}.html"`);
    const item = (ZEUMS[zeumsKey(name)!].items as ZeumsItem[]).find((i) => i.id === id)!;
    if (item.kind === "html") return markup.includes(`title="${escape(item.title)}"`) && /<iframe /.test(markup);
    if (item.kind === "image") return markup.includes(`alt="${escape(item.title)}"`);
    return markup.includes(`poster="${escape(item.thumb)}"`) && /<video /.test(markup);
  };
  assert.equal(Object.keys(PIECES).length, 8);
  for (const [name, ids] of Object.entries(PIECES)) {
    // The last piece, so the selector's default selection can't pass for it.
    const id = ids[ids.length - 1];
    const context = {
      ...initContext,
      orderState: [[name], () => null] as [string[], () => null],
      minimizedState: [{}, () => null] as [Record<string, boolean>, () => null],
      openState: [{ [name]: true }, () => null] as [Record<string, boolean>, () => null],
      pieceRequest: { windowKey: name, pieceId: id },
      activeWindow: name,
      ready: true,
    };
    const markup = html(<WindowsContext.Provider value={context}>{element(name)}</WindowsContext.Provider>);
    assert.ok(!markup.includes('class="classic-inset p95-field flex-initial'), `${name}: shows its selector`);
    assert.ok(pieceShown(name, id, markup), `${name}: doesn't show ${id}`);
    // Without a request for it, the same window still opens on its selector.
    const plain = html(<WindowsContext.Provider value={{ ...context, pieceRequest: { ...context.pieceRequest, windowKey: "other" } }}>{element(name)}</WindowsContext.Provider>);
    assert.ok(plain.includes('class="classic-inset p95-field flex-initial'), `${name}: no selector without a request`);
  }
});

test("SCOTT-1058: Folder, Find and My Computer show View, Edit and Help as menu buttons, not disabled placeholders; a window with its own menu doesn't", () => {
  // The menu row's first-level titles: a button whose text is the label, first letter underlined.
  const titles = (markup: string) =>
    Array.from(markup.matchAll(/<button [^>]*aria-haspopup="menu"[^>]*><span class="underline">(.)<\/span>([^<]*)<\/button>/g), (m) => m[1] + m[2]);
  const placeholder = /<p [^>]*><span class="underline">[VEH]<\/span>(iew|dit|elp)<\/p>/;
  const shown = {
    Folder: html(<FolderWindow group={groupsFor("year")[0]} />),
    Find: html(<FindWindow />),
    "My Computer": html(<SettingsWindow />),
  };
  for (const [name, markup] of Object.entries(shown)) {
    assert.deepEqual(titles(markup), ["View", "Edit", "Help"], name);
    assert.ok(!placeholder.test(markup), `${name}: still shows a placeholder`);
  }
  const home = html(<HomeWindow />);
  assert.deepEqual(titles(home), []);
  assert.ok(!placeholder.test(home), "Welcome shows a placeholder");
});

test("SCOTT-1064: Techtonic frames its site, with Seed and About in the menu and the standalone link on About", () => {
  const markup = windows.Techtonic();
  assert.deepEqual(menuLabels(markup), ["Seed", "About"]);
  const frames = markup.match(/<iframe [^>]*>/g) ?? [];
  assert.equal(frames.length, 1, markup);
  assert.match(frames[0], /\bsrc="https:\/\/techtonic\.ev3\.art\/"/, frames[0]);
  assert.match(frames[0], /\ballow="fullscreen"/, frames[0]);
  assert.ok(!markup.includes("Mint now"), "still shows Mint now");
  assert.ok(!menuLabels(markup).includes("Visit"), "still has Visit");
  const about = markup.match(/<div id="techtonic-about"[^>]*>(.*?)<button /)?.[1] ?? "";
  for (const paragraph of [
    "An exploration of pixels and natural movement. Digital systems with a life of their own, colliding and breaking apart, ebbing and flowing over time.",
    "This long-form generative collection has 999 unique pieces, each grown from its own seed. Every piece opens at its snapshot, 33 seconds along its unique path, and keeps evolving from there for as long as you watch.",
  ]) assert.ok(about.includes(`>${paragraph}</p>`), `About lacks: ${paragraph}`);
  const link = about.match(/<a [^>]*>here<\/a>/)?.[0];
  assert.ok(link, `About has no "here" link: ${about}`);
  assert.match(link!, /\bhref="https:\/\/techtonic\.ev3\.art"/, link);
  assert.match(link!, /\btarget="_blank"/, link);
  assert.match(link!, /\brel="noopener noreferrer"/, link);
  assert.ok(about.replace(/<[^>]+>/g, "").includes("View the full standalone app here."), about);
});

test("SCOTT-1064: a Techtonic seed loads the site with ?seed=, and no seed loads the plain site", () => {
  assert.equal(techtonicSrc(""), "https://techtonic.ev3.art/");
  assert.equal(techtonicSrc("42"), "https://techtonic.ev3.art/?seed=42");
  assert.equal(techtonicSrc("a b&c"), "https://techtonic.ev3.art/?seed=a%20b%26c");
});

test("SCOTT-1065: fitAspect gives the largest window at the media's ratio that fits the desktop, pulled back on-screen", () => {
  const inset = { w: 12, h: 76 };
  const check = (name: string, aspect: Aspect, desktop: Size, position: Position) => {
    const { size, position: at } = fitAspect(aspect, desktop, position);
    const cw = size.w - aspect.chrome.w;
    const ch = size.h - aspect.chrome.h;
    // The media, contain-fit in the content box, leaves under 1px of bars.
    const bars = cw / ch > aspect.ratio ? cw - ch * aspect.ratio : ch - cw / aspect.ratio;
    assert.ok(bars <= 1, `${name}: content ${cw}x${ch} leaves ${bars}px bars at ${aspect.ratio}`);
    assert.ok(at.x >= 0 && at.y >= 0 && at.x + size.w <= desktop.w && at.y + size.h <= desktop.h, `${name}: ${JSON.stringify({ size, at })} leaves ${JSON.stringify(desktop)}`);
    // As large as fits: the window meets the desktop's edge on its limiting axis, short by
    // less than one px step of its short side.
    const step = Math.max(aspect.ratio, 1 / aspect.ratio) + 1;
    assert.ok(desktop.w - size.w < step || desktop.h - size.h < step, `${name}: ${size.w}x${size.h} could be larger in ${desktop.w}x${desktop.h}`);
    return { size, at };
  };
  // Landscape on a wide desktop: height-limited.
  const wide = check("16:9", { ratio: 16 / 9, chrome: inset }, { w: 1440, h: 860 }, { x: 150, y: 30 });
  assert.equal(wide.size.h, 860);
  assert.deepEqual(wide.at, { x: 1440 - wide.size.w, y: 0 });
  // Portrait: height-limited, position kept where it fits.
  const tall = check("CEASEFIRE", { ratio: 0.625, chrome: inset }, { w: 1440, h: 860 }, { x: 150, y: 30 });
  assert.ok(tall.size.w < tall.size.h);
  assert.equal(tall.at.x, 150);
  // A desktop smaller than the ideal: wide media becomes width-limited and shrinks on both axes.
  const small = check("DEGEN DOLLAR", { ratio: 4000 / 1789, chrome: inset }, { w: 1024, h: 600 }, { x: 400, y: 200 });
  assert.ok(small.size.w <= 1024 && small.size.h < 600);
  // Pulled back only as far as needed.
  assert.deepEqual(small.at, { x: Math.min(400, 1024 - small.size.w), y: Math.min(200, 600 - small.size.h) });
  // Sk3tch: a fit below its compact threshold refits with the compact chrome.
  const sk3tch: Aspect = { ratio: 4 / 3, chrome: { w: 86, h: 136 }, compact: { below: { w: 553, h: 486 }, chrome: { w: 86, h: 146 } } };
  assert.deepEqual(fitAspect(sk3tch, { w: 500, h: 400 }, { x: 0, y: 0 }).size, fitAspect({ ratio: 4 / 3, chrome: { w: 86, h: 146 } }, { w: 500, h: 400 }, { x: 0, y: 0 }).size);
  assert.deepEqual(fitAspect(sk3tch, { w: 1440, h: 860 }, { x: 0, y: 0 }).size, fitAspect({ ratio: 4 / 3, chrome: { w: 86, h: 136 } }, { w: 1440, h: 860 }, { x: 0, y: 0 }).size);
});

test("SCOTT-1079: dragging an edge or corner moves only that side, which stops at the 200px minimum and at the desktop's edge", () => {
  const desktop = { w: 1440, h: 860 };
  const start = { position: { x: 300, y: 200 }, size: { w: 500, h: 300 } };
  // Each side as left, top, right, bottom, so a side that must not move is compared directly.
  const sides = (edge: Edge, delta: Position, from = start) => {
    const { position, size } = resizeFromEdge(edge, from, delta, desktop);
    return [position.x, position.y, position.x + size.w, position.y + size.h];
  };
  // Dragged 30px outward on both axes: each edge takes only its own axis, each corner both.
  assert.deepEqual(sides("n", { x: -30, y: -30 }), [300, 170, 800, 500]);
  assert.deepEqual(sides("s", { x: 30, y: 30 }), [300, 200, 800, 530]);
  assert.deepEqual(sides("w", { x: -30, y: -30 }), [270, 200, 800, 500]);
  assert.deepEqual(sides("e", { x: 30, y: 30 }), [300, 200, 830, 500]);
  assert.deepEqual(sides("nw", { x: -30, y: -30 }), [270, 170, 800, 500]);
  assert.deepEqual(sides("ne", { x: 30, y: -30 }), [300, 170, 830, 500]);
  assert.deepEqual(sides("sw", { x: -30, y: 30 }), [270, 200, 800, 530]);
  assert.deepEqual(sides("se", { x: 30, y: 30 }), [300, 200, 830, 530]);
  // Inward past the minimum: the dragged sides stop 200px from the opposite ones.
  assert.deepEqual(sides("nw", { x: 2000, y: 2000 }), [600, 300, 800, 500]);
  assert.deepEqual(sides("se", { x: -2000, y: -2000 }), [300, 200, 500, 400]);
  assert.deepEqual(sides("ne", { x: -2000, y: 2000 }), [300, 300, 500, 500]);
  assert.deepEqual(sides("sw", { x: 2000, y: -2000 }), [600, 200, 800, 400]);
  // Outward past the desktop: the dragged sides stop at its edge.
  assert.deepEqual(sides("nw", { x: -2000, y: -2000 }), [0, 0, 800, 500]);
  assert.deepEqual(sides("se", { x: 2000, y: 2000 }), [300, 200, 1440, 860]);
  assert.deepEqual(sides("ne", { x: 2000, y: -2000 }), [300, 0, 1440, 500]);
  assert.deepEqual(sides("sw", { x: -2000, y: 2000 }), [0, 200, 800, 860]);
});

test("SCOTT-1065 F1: a piece of another ratio opened while maximized is fitted when the window is restored", () => {
  // Drive the real hook through a minimal React 18 dispatcher: state and refs persist by call order,
  // and effects run by React's rule (no dependency list, or one of its dependencies changed).
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const internals = require("react").__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentDispatcher;
  const slots: unknown[] = [];
  const effectDeps: (unknown[] | undefined)[] = [];
  let slot = 0;
  let effect = 0;
  let dirty = false;
  let pending: (() => void)[] = [];
  const dispatcher = {
    useContext: () => ({ minimizedState: [{}, () => null] }),
    useRef: (init: unknown) => {
      const i = slot++;
      if (!(i in slots)) slots[i] = { current: init };
      return slots[i];
    },
    useState: (init: unknown) => {
      const i = slot++;
      if (!(i in slots)) slots[i] = [init, (v: unknown) => { (slots[i] as unknown[])[0] = v; dirty = true }];
      return slots[i];
    },
    useCallback: (fn: unknown, deps: unknown[]) => {
      const i = slot++;
      const prev = slots[i] as [unknown, unknown[]] | undefined;
      if (!prev || deps.some((d, j) => !Object.is(d, prev[1][j]))) slots[i] = [fn, deps];
      return (slots[i] as [unknown, unknown[]])[0];
    },
    useEffect: (run: () => void, deps?: unknown[]) => {
      const i = effect++;
      const before = effectDeps[i];
      if (i in effectDeps && deps && before && !deps.some((d, j) => !Object.is(d, before[j]))) return;
      effectDeps[i] = deps;
      pending.push(run);
    },
  };
  const g = globalThis as unknown as Record<string, unknown>;
  const desktop = { w: 1440, h: 860 };
  g.document = { getElementById: () => ({ offsetWidth: desktop.w, offsetHeight: desktop.h }) };
  g.window = { innerWidth: 1440, innerHeight: 900, addEventListener: () => null, removeEventListener: () => null };
  const chrome = { w: 12, h: 76 };
  let result: ReturnType<typeof useDragResize> | undefined;
  const render = (ratio: number) => {
    do {
      dirty = false;
      slot = 0;
      effect = 0;
      pending = [];
      const prev = internals.current;
      internals.current = { ...dispatcher, useLayoutEffect: dispatcher.useEffect };
      try {
        result = useDragResize({ x: 150, y: 30 }, undefined, "on being human", { ratio, chrome });
      } finally {
        internals.current = prev;
      }
      pending.forEach((run) => run());
    } while (dirty);
    return result!;
  };
  try {
    // on being human opens on a 9:16 piece and is maximized, then c (16:9) opens, then it's restored.
    const portrait = render(9 / 16);
    assert.deepEqual(portrait.size, fitAspect({ ratio: 9 / 16, chrome }, desktop, { x: 150, y: 30 }).size);
    portrait.handleMaximize();
    assert.equal(render(9 / 16).isMax, true);
    render(16 / 9).handleMaximize();
    const restored = render(16 / 9);
    assert.equal(restored.isMax, false);
    assert.deepEqual(restored.size, fitAspect({ ratio: 16 / 9, chrome }, desktop, { x: 150, y: 30 }).size);
  } finally {
    delete g.document;
    delete g.window;
  }
});

test("SCOTT-997: a window opened in a work page's server HTML nests no button in a button, which the HTML parser would reshape and break hydration", () => {
  // Whether any <button> opens before the one around it closes.
  const nestedButton = (markup: string) => {
    let depth = 0;
    for (const tag of markup.match(/<\/?button\b/g) ?? []) {
      if (tag === "</button") depth--;
      else if (++depth > 1) return true;
    }
    return false;
  };
  const seedWindows: [string, ReactElement][] = [
    [WINDOWS.DUET, <DUETWindow key="d" />],
    [WINDOWS.NOISE, <NoiseWindow key="n" />],
    [WINDOWS.MAURER, <MaurerWindow key="m" />],
    [WINDOWS.ITB, <InTheBeginningWindow key="i" />],
    [WINDOWS.TECHTONIC, <TechtonicWindow key="t" />],
    [WINDOWS.REMEMBER, <RememberWindow key="r" />],
  ];
  for (const [windowKey, element] of seedWindows) {
    const context = {
      ...initContext,
      orderState: [[windowKey], () => null] as [string[], () => null],
      minimizedState: [{}, () => null] as [Record<string, boolean>, () => null],
      openState: [{ [windowKey]: true }, () => null] as [Record<string, boolean>, () => null],
      ready: true,
    };
    const server = html(<WindowsContext.Provider value={{ ...context, serverWindow: windowKey }}>{element}</WindowsContext.Provider>);
    assert.ok(!nestedButton(server), `${windowKey}: a button inside a button in server HTML`);
    // Opened on the desktop, it keeps its Seed field from the first render, as before.
    const client = html(<WindowsContext.Provider value={context}>{element}</WindowsContext.Provider>);
    assert.ok(/placeholder="Seed"/.test(client), `${windowKey}: no Seed field`);
  }
});

test("SCOTT-997: a work window is a dialog named by its title and described by its About, kept screen-reader-only while closed, and its hidden details", () => {
  const markup = windows.R3MIX();
  const root = markup.match(/^<div [^>]*>/)![0];
  assert.match(root, /\brole="dialog"/, root);
  assert.match(root, /\baria-modal="false"/, root);
  assert.match(root, /\baria-labelledby="r3mix-title"/, root);
  assert.match(root, /\baria-describedby="r3mix-about r3mix-details"/, root);
  assert.match(markup, /<p id="r3mix-title"[^>]*>R3MIX<\/p>/);
  // Closed: visually hidden, never display:none, with its links out of the Tab order.
  const about = markup.match(/<div id="r3mix-about" class="([^"]*)">(.*?)<div hidden="">/);
  assert.ok(about, "a closed About panel, its controls hidden");
  assert.deepEqual(about![1].split(" ").filter((c) => c === "sr-only" || c === "hidden"), ["sr-only"]);
  assert.ok(about![2].includes("R3MIX is a series of glitch studies."), about![2]);
  const link = about![2].match(/<a [^>]*href="https:\/\/x\.com\/Rez_inProgress"[^>]*>/)?.[0];
  assert.match(link ?? "", /\btabindex="-1"/, link);
  // Details: facts, still, each piece, and the work's absolute URL, links untabbable.
  const details = markup.match(/<div id="r3mix-details" class="sr-only[^"]*">(.*?)<\/div>/)?.[1] ?? "";
  assert.ok(details.includes("R3MIX by EV3, 2024. Media: code. Experience: Generative."), details);
  assert.match(details, /<img [^>]*src="https:\/\/www\.ev3\.art\/images\/thumbs\/[^"]+"[^>]*alt="R3MIX by EV3"/);
  assert.match(details, /<a href="https:\/\/www\.ev3\.art\/work\/r3mix" tabindex="-1">/);
  assert.ok(!/<a (?![^>]*tabindex="-1")[^>]*>/.test(details), details);
  // Sk3tch has no About panel: its catalog About is in its details.
  const sk3tch = html(<Sk3tchWindow />);
  assert.match(sk3tch, /<div id="sk3tch-details"[^>]*>.*<div id="sk3tch-about"><p>An interactive glitchy painting app by EV3/);
  // Non-work windows are dialogs too, with nothing to describe them.
  const find = html(<FindWindow />);
  assert.match(find, /^<div [^>]*role="dialog"/);
  assert.ok(!/^<div [^>]*aria-describedby/.test(find), find.slice(0, 300));
});

test("SCOTT-997: folder and Find entries are links to each work's page, and a window's controls are named for it", () => {
  const group = groupsFor(DEFAULT_GROUP_BY)[0];
  const hrefs = (markup: string) => Array.from(markup.matchAll(/<a href="([^"]*)"/g), (m) => m[1]);
  const folder = html(<FolderWindow group={group} />);
  assert.ok(!folder.includes('role="listbox"'), "a folder lists links, not options");
  assert.deepEqual(hrefs(folder), group.keys.map((key) => workPathOf(key)));
  const find = hrefs(html(<FindWindow />));
  assert.equal(find.length, 19);
  assert.ok(find.every((href) => /^\/work\/[a-z0-9-]+$/.test(href)), find.join(" "));
  const duet = windows.DUET();
  for (const control of ["Minimize", "Maximize", "Close"]) assert.match(duet, new RegExp(`aria-label="${control} DUET"`));
});

test("SCOTT-997: once Welcome has typed out, none of its links or buttons sit inside an aria-hidden subtree", () => {
  // Render Welcome as it is after typing: its first state (typed) holds more than the whole text.
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const react = require("react");
  const useState = react.useState;
  let first = true;
  react.useState = (init: unknown) => {
    if (!first) return useState(init);
    first = false;
    return [Number.MAX_SAFE_INTEGER, () => null];
  };
  let markup: string;
  try {
    markup = html(<HomeWindow />);
  } finally {
    react.useState = useState;
  }
  const content = markup.match(/<div class="bg-windowsPaper[^"]*">(.*)$/)?.[1] ?? "";
  assert.ok(content.includes(">Sk3tch</button>"), content);
  // (The window chrome's grip is an aria-hidden svg; the text's wrapper is a div.)
  assert.ok(!content.includes('<div aria-hidden="true">'), content);
  // Its controls are each in the Tab order once, as on main.
  assert.equal((content.match(/>Sk3tch<\/button>/g) ?? []).length, 1, content);
  assert.ok(!/<(a|button) [^>]*tabindex="-1"/.test(content), content);
});

test("SCOTT-997 B1: the moved desktop keeps main's palette hooks: the icon filters, and each icon's label span and kind class", () => {
  const markup = html(<Desktop>{null}</Desktop>);
  for (const id of ["ev3-threshold", "ev3-threshold-invert", "ev3-dither"]) assert.ok(markup.includes(`<filter id="${id}"`), `filter ${id}`);
  const icons = Array.from(markup.matchAll(/<button type="button"[^>]*>.*?<\/button>/g), (m) => m[0]).filter((b) => b.includes("ev3-desktop-label"));
  assert.ok(icons.length > 5, `${icons.length} desktop icons with a label span`);
  for (const icon of icons) assert.match(icon, /<img [^>]*class="[^"]*ev3-icon-(art|pixel)/, icon);
});

test("SCOTT-997 T2: while Welcome is still typing, what it has typed so far stays out of the Tab order inside its aria-hidden layer", () => {
  // Render Welcome partway through typing: its first state (typed) ends just past the Sk3tch line.
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const react = require("react");
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { lineEnds } = require("../Lines");
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { contentList } = require("../../data/welcome");
  const ends: number[] = lineEnds(contentList);
  const partway = ends.find((end, i) => contentList[i] && JSON.stringify(contentList[i]).includes("Sk3tch"))!;
  assert.ok(partway < ends[ends.length - 1], "Sk3tch's line ends before the text does");
  const useState = react.useState;
  let first = true;
  react.useState = (init: unknown) => {
    if (!first) return useState(init);
    first = false;
    return [partway, () => null];
  };
  let markup: string;
  try {
    markup = html(<HomeWindow />);
  } finally {
    react.useState = useState;
  }
  const typedLayer = markup.match(/<div aria-hidden="true">(.*)$/)?.[1] ?? "";
  assert.ok(typedLayer.includes(">Sk3tch</button>"), typedLayer);
  const controls = typedLayer.match(/<(a|button) [^>]*>/g) ?? [];
  assert.ok(controls.length > 0, typedLayer);
  for (const tag of controls) assert.match(tag, /tabindex="-1"/, tag);
});

test("Welcome types the new copy at a natural pace, with longer pauses at sentences, links, lines and the marked buffers", () => {
  const welcome = (typed: number, cursor?: { blinking: boolean }) =>
    html(<WindowsContext.Provider value={{} as never}>{renderWelcome(typed, cursor)}</WindowsContext.Provider>);
  const plain = (markup: string) => markup.replace(/<[^>]+>/g, "");
  const final = welcome(WAITS.length - 1);
  for (const line of [
    "Hey there.",
    "My name is Scott, I go by EV3 online. I’m a creative technologist.",
    "I like to experiment and explore artistic expression with code.",
    "I like falling down random tech rabbit holes and digging around, breaking things and mashing things together.",
    "Sometimes I’ll come back up with something worth sharing.",
    "I have recently finished two large projects:",
    "Sk3tch, an interactive glitch drawing program. Showcased as an interactive installation in London, 2026 for the “mallow x Caravana: A Group Show” exhibit.",
    "Techtonic, a long-form generative collection. An exploration of pixels and natural movement. Digital systems with a life of their own, colliding and breaking apart, ebbing and flowing over time.",
    "To explore my full portfolio double click on any of the folders, or click here for a random piece.",
    "Click My Computer to sort the works into different groupings and change other elements of the site.",
    "Sincerely,",
    "EV3",
  ]) assert.ok(plain(final).includes(line), `final text lacks: ${line}`);
  assert.ok(final.includes('<button class="underline">Techtonic</button>'), "Techtonic doesn't open its window");
  assert.ok(!final.includes("mallow.art/gumball"), "Techtonic still links the mint");
  assert.ok(welcome(0, { blinking: true }).includes("animate-blink"));

  // The text shown at each count typed, and the mean wait where it ends a given way.
  const shown = WAITS.map((_, typed) => plain(welcome(typed)));
  const mean = (ends: (text: string, typed: number) => boolean) => {
    const waits = WAITS.filter((_, typed) => typed > 0 && ends(shown[typed], typed));
    assert.ok(waits.length, "no such place");
    return waits.reduce((sum, wait) => sum + wait, 0) / waits.length;
  };
  // Inside a line: the next character is on the same line.
  const blocks = WAITS.map((_, typed) => (welcome(typed).match(/<(p|li|div)\b/g) ?? []).length);
  const sameLine = (typed: number) => typed + 1 < WAITS.length && blocks[typed + 1] === blocks[typed];
  const key = mean((text, typed) => /[a-z]$/.test(text) && sameLine(typed));
  const sentence = mean((text, typed) => /[.:]$/.test(text) && sameLine(typed));
  const link = mean((text) => /(Sk3tch|Techtonic|click here|My Computer)$/.test(text));
  const lineBreak = mean((text, typed) => /[.:]$/.test(text) && !sameLine(typed) && !/(technologist|together|sharing)\.$/.test(text));
  const hold = (end: string) => WAITS[shown.findIndex((text) => text.endsWith(end))];
  assert.ok(key < 120, `typing too slow: ${key}`);
  assert.ok(key + 200 < sentence && sentence < lineBreak, `key ${key}, sentence ${sentence}, line ${lineBreak}`);
  assert.ok(link > key + 250, `no pause after links: ${link}`);
  for (const end of ["creative technologist.", "mashing things together.", "something worth sharing."]) assert.ok(hold(end) > lineBreak * 1.5, `no buffer after ${end}`);
});

test("Folders open staggered: every folder in a grouping opens at its own top/left", () => {
  for (const groupBy of ["year", "media", "experience"] as const) {
    const spots = groupsFor(groupBy).map((group, index) => {
      const m = html(<FolderWindow group={group} index={index} />).match(/top:(\d+)px;left:(\d+)px/);
      assert.ok(m, `${groupBy} ${group.name} has a position`);
      return `${m[1]},${m[2]}`;
    });
    assert.equal(new Set(spots).size, spots.length, `${groupBy}: ${spots.join(" ")}`);
  }
});
