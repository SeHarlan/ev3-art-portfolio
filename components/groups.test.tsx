import assert from "node:assert/strict";
import { test } from "node:test";
import { ICONS, WINDOWS } from "../context/WindowsProvider";
import { ART_KEYS, desktopKeys, groupsFor, hasTags, iconKindClass, matchesSearch, randomArtPick, TOP_LEVEL } from "../data/groups";
import { PIECES } from "../data/pieces";
import { ZEUMS } from "../data/zeums";

const asObject = (groups: { name: string; keys: string[] }[]) =>
  groups.map(({ name, keys }) => [name, keys] as const);

test("Year: folders 2026→2022, each work in exactly one, in window order", () => {
  assert.deepEqual(asObject(groupsFor("year")), [
    ["2026", ["techtonic", "on being human", "Sk3tch"]],
    ["2025", ["CEASEFIRE", "remember.exe", "s34s0ns", "Exaltation of Isaac"]],
    ["2024", ["3xGP", "ITB", "R3MIX", "some days"]],
    ["2023", ["DUET", "it's just noise", "Maurer Expanse", '"Progress"', "A Single Path", "T3RRA"]],
    ["2022", ["A Flower Blooms in Autumn", "Tune Out"]],
  ]);
  const all = groupsFor("year").flatMap(g => g.keys);
  assert.equal(all.length, ART_KEYS.length);
  assert.deepEqual(new Set(all), new Set(ART_KEYS));
});

test("Media: code, video, image, audio, with multi-tag works in every folder", () => {
  assert.deepEqual(asObject(groupsFor("media")), [
    ["code", ["3xGP", "DUET", "it's just noise", "ITB", "R3MIX", "Maurer Expanse", "techtonic", "on being human", "Sk3tch", "remember.exe", '"Progress"']],
    ["video", ["some days", "CEASEFIRE", "Exaltation of Isaac", "T3RRA", "A Flower Blooms in Autumn", "Tune Out"]],
    ["image", ["s34s0ns", "A Single Path", "T3RRA"]],
    ["audio", ["DUET", "A Flower Blooms in Autumn", "Tune Out"]],
  ]);
});

test("Experience: Interactive, Generative, Fixed, each work in exactly one", () => {
  assert.deepEqual(asObject(groupsFor("experience")), [
    ["Interactive", ["DUET", "ITB", "Maurer Expanse", "Sk3tch", "remember.exe", '"Progress"']],
    ["Generative", ["3xGP", "it's just noise", "R3MIX", "techtonic", "on being human"]],
    ["Fixed", ["some days", "CEASEFIRE", "s34s0ns", "Exaltation of Isaac", "A Single Path", "T3RRA", "A Flower Blooms in Autumn", "Tune Out"]],
  ]);
});

test("every art window has tags; Welcome, My Computer and Find don't and aren't art", () => {
  assert.equal(ART_KEYS.length, 19);
  for (const key of ART_KEYS) assert.ok(hasTags(key), key);
  for (const key of [WINDOWS.HOME, WINDOWS.SETTINGS, WINDOWS.FIND]) {
    assert.ok(!hasTags(key), key);
    assert.ok(!ART_KEYS.includes(key), key);
  }
  // Independent of how ART_KEYS is built: every window but these three is art, so a window with no TAGS row fails here.
  const nonArt: string[] = [WINDOWS.HOME, WINDOWS.SETTINGS, WINDOWS.FIND];
  assert.deepEqual(ART_KEYS, Object.values(WINDOWS).filter(k => !nonArt.includes(k)));
});

test("matchesSearch: case-insensitive substring of the name or any tag", () => {
  const find = (q: string) => ART_KEYS.filter(k => matchesSearch(k, q));
  assert.equal(find("").length, 19);
  assert.deepEqual(find("audio"), ["DUET", "A Flower Blooms in Autumn", "Tune Out"]);
  assert.deepEqual(find("AUDIO"), find("audio"));
  assert.deepEqual(find("maur"), ["Maurer Expanse"]);
  assert.deepEqual(find("2026"), ["techtonic", "on being human", "Sk3tch"]);
  assert.deepEqual(find("xyz"), []);
  assert.deepEqual(find("fixed"), groupsFor("experience").find(g => g.name === "Fixed")!.keys);
  assert.deepEqual(find("IMAGE"), ["s34s0ns", "A Single Path", "T3RRA"]);
});

test("B4: the Introduction window is named Welcome, under the same HOME key", () => {
  assert.equal(WINDOWS.HOME, "Welcome");
});

test("B5: My Computer, Find and Welcome come first on the desktop and in Start, then the folders", () => {
  assert.deepEqual(TOP_LEVEL, ["My Computer", "Find", "Welcome"]);
  assert.deepEqual(desktopKeys("year"), ["My Computer", "Find", "Welcome", "2026", "2025", "2024", "2023", "2022"]);
  assert.deepEqual(desktopKeys("media").slice(3), ["code", "video", "image", "audio"]);
});

test("SCOTT-1057: the eight multi-piece windows have piece lists; remember.exe has its 21 memories", () => {
  assert.deepEqual(Object.keys(PIECES).sort(), [
    "3xGP", "A Single Path", "R3MIX", "T3RRA", "Tune Out", "on being human", "remember.exe", "s34s0ns",
  ].sort());
  assert.equal(PIECES[WINDOWS.REMEMBER].length, 21);
  assert.deepEqual(PIECES[WINDOWS.REMEMBER], ZEUMS.REMEMBER.items.map(i => i.id));
});

test("SCOTT-1057: a random pick names a piece of its own window for a multi-piece window, and none otherwise", () => {
  const seen = new Set<string>();
  for (let i = 0; i < 5000; i++) {
    const { windowKey, pieceId } = randomArtPick();
    seen.add(windowKey);
    assert.ok(ART_KEYS.includes(windowKey), windowKey);
    if (PIECES[windowKey]) assert.ok(pieceId && PIECES[windowKey].includes(pieceId), `${windowKey}: ${pieceId}`);
    else assert.equal(pieceId, undefined, windowKey);
  }
  assert.equal(seen.size, ART_KEYS.length, "every art window comes up");
});

test("SCOTT-1057: a random pick never returns exclude, and every other window still comes up", () => {
  for (const exclude of [WINDOWS.R3MIX, WINDOWS.DUET]) {
    const seen = new Set<string>();
    for (let i = 0; i < 5000; i++) seen.add(randomArtPick(exclude).windowKey);
    assert.ok(!seen.has(exclude), exclude);
    assert.equal(seen.size, ART_KEYS.length - 1, exclude);
  }
});

test("SCOTT-1067: pixel icons are the /svg/*-icon.svg ones, the static icon and Maurer's logo; every other icon is art", () => {
  const pixel = new Set(["/images/static-icon.png", "/images/small-alt-logo.png", "/svg/sk3tch-icon.svg", "/svg/find-icon.svg", "/svg/my-computer-icon.svg"]);
  for (const src of Object.values(ICONS)) {
    assert.equal(iconKindClass(src), pixel.has(src) ? "ev3-icon-pixel" : "ev3-icon-art", src);
  }
  assert.equal(Object.values(ICONS).filter(src => !pixel.has(src)).length, 17, "art icons");
});
