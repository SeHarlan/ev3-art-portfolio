import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { ART_KEYS } from "../data/groups";
import { lineText } from "../data/lines";
import { PIECES } from "../data/pieces";
import { WINDOWS } from "../data/windows";
import { absoluteUrl, workBySlug, workByWindowKey, WORKS } from "../data/works";

const SLUGS = [
  "3xgp", "duet", "its-just-noise", "itb", "r3mix", "maurer-expanse", "some-days", "techtonic", "on-being-human", "sk3tch",
  "ceasefire", "remember-exe", "s34s0ns", "exaltation-of-isaac", "progress", "a-single-path", "t3rra", "a-flower-blooms-in-autumn", "tune-out",
];

test("SCOTT-997: the catalog has the 19 works, one per art window, in window order, with the agreed slugs", () => {
  assert.equal(WORKS.length, 19);
  assert.deepEqual(WORKS.map(w => w.slug), SLUGS);
  assert.deepEqual(WORKS.map(w => w.windowKey), ART_KEYS);
  for (const work of WORKS) {
    assert.equal(workBySlug(work.slug), work);
    assert.equal(workByWindowKey(work.windowKey), work);
    assert.equal(work.title, work.windowKey);
  }
  assert.equal(workBySlug("nope"), undefined);
  assert.equal(workByWindowKey(WINDOWS.HOME), undefined);
});

test("SCOTT-997: every work has a title, a description taken verbatim from its About, and a still", () => {
  for (const work of WORKS) {
    assert.ok(work.title, work.slug);
    assert.ok(work.about.some(line => lineText(line)), `${work.slug} has no About text`);
    const about = work.about.map(lineText).join(" ");
    assert.ok(work.description && about.includes(work.description), `${work.slug}: description not in About: ${work.description}`);
    assert.ok(work.still.startsWith("/"), `${work.slug}: still ${work.still}`);
  }
});

test("SCOTT-997: every local still, thumb and piece file exists under public/", () => {
  const local = (path: string) => !/^https?:\/\//.test(path);
  const file = (path: string) => join(process.cwd(), "public", path.split("?")[0]);
  for (const work of WORKS) {
    assert.ok(existsSync(file(work.still)), `${work.slug}: ${work.still}`);
    for (const item of work.items) {
      assert.ok(existsSync(file(item.thumb)), `${work.slug}/${item.id}: ${item.thumb}`);
      if (item.url && local(item.url)) assert.ok(existsSync(file(item.url)), `${work.slug}/${item.id}: ${item.url}`);
    }
  }
});

test("SCOTT-997: a series' items are the pieces its selector offers; other works aren't series", () => {
  for (const work of WORKS) {
    const pieces = PIECES[work.windowKey];
    assert.equal(work.series, !!pieces, work.slug);
    if (pieces) assert.deepEqual(work.items.map(i => i.id), pieces, work.slug);
  }
});

test("SCOTT-997: absoluteUrl puts root-relative paths on the canonical host and leaves absolute URLs", () => {
  assert.equal(absoluteUrl("/images/x.jpg"), "https://www.ev3.art/images/x.jpg");
  assert.equal(absoluteUrl("https://techtonic.ev3.art/"), "https://techtonic.ev3.art/");
});

const jpegSize = (buf: Buffer) => {
  for (let i = 2; i < buf.length; ) {
    const marker = buf[i + 1];
    if (marker >= 0xc0 && marker <= 0xc2) return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
    i += 2 + buf.readUInt16BE(i + 2);
  }
  throw new Error("no SOF marker");
};

test("SCOTT-997 T1: every work's still is its own full-size JPEG, never a selector thumbnail, so share previews aren't tiny", () => {
  for (const work of WORKS) {
    assert.equal(work.still, `/images/thumbs/${work.slug}.jpg`, work.slug);
    const { width, height } = jpegSize(readFileSync(join(process.cwd(), "public", work.still)));
    assert.ok(Math.max(width, height) >= 600, `${work.slug}: ${width}×${height}`);
  }
});
