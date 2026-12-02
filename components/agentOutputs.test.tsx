import assert from "node:assert/strict";
import { test } from "node:test";
import { lineText } from "../data/lines";
import { absoluteUrl, workBySlug, WORKS } from "../data/works";
import { agentFile, robotsTxt, sitemapXml } from "../lib/agentFiles";
import { config as middlewareConfig, middleware } from "../middleware";
import { homeMarkdown, llmsFullTxt, llmsTxt, workMarkdown } from "../lib/markdown";

const h1s = (markdown: string) => markdown.split("\n").filter(line => line.startsWith("# "));

// Every Markdown link target: absolute on the canonical host or another site, never root-relative.
const linkTargets = (markdown: string) => Array.from(markdown.matchAll(/\]\(([^)]*)\)/g), m => m[1]);

test("SCOTT-997: each work's Markdown has its title, facts, About, still and canonical URL", () => {
  for (const work of WORKS) {
    const md = workMarkdown(work);
    assert.deepEqual(h1s(md), [`# ${work.title}`], work.slug);
    for (const fact of [work.year, ...work.media, work.experience, work.description]) {
      assert.ok(md.includes(fact), `${work.slug}: ${fact}`);
    }
    // Each About line whole, once its links are unwrapped to their text.
    const plain = md.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
    for (const line of work.about.map(lineText).filter(Boolean)) {
      assert.ok(plain.includes(line), `${work.slug}: About line ${line}`);
    }
    assert.ok(md.includes(`](${absoluteUrl(work.still)})`), `${work.slug}: still`);
    assert.ok(md.includes(`Canonical URL: https://www.ev3.art/work/${work.slug}`), work.slug);
    for (const url of linkTargets(md)) assert.match(url, /^https:\/\//, `${work.slug}: ${url}`);
  }
});

test("SCOTT-997: a work's Markdown lists its series pieces with images, its media files and its external links", () => {
  const duet = workMarkdown(workBySlug("duet")!);
  assert.ok(duet.includes("DUET is an audio-visual art algorithm."));
  assert.ok(!duet.includes("## Pieces"));

  const r3mix = workMarkdown(workBySlug("r3mix")!);
  assert.ok(r3mix.includes("## Pieces"));
  for (const item of workBySlug("r3mix")!.items) assert.ok(r3mix.includes(`![${item.title}](${absoluteUrl(item.thumb)})`), item.id);
  assert.ok(r3mix.includes("[Rez](https://x.com/Rez_inProgress)"));

  const terra = workMarkdown(workBySlug("t3rra")!);
  assert.ok(terra.includes("https://k4xw43ajr4eh6re3.public.blob.vercel-storage.com/terra/"));

  const progress = workMarkdown(workBySlug("progress")!);
  assert.ok(progress.includes("## Media"));
  assert.ok(progress.includes("https://www.ev3.art/pieces/progress/"));

  const techtonic = workMarkdown(workBySlug("techtonic")!);
  assert.ok(techtonic.includes("## Links"));
  assert.ok(techtonic.includes("[Standalone app](https://techtonic.ev3.art/)"));
});

test("SCOTT-997: the home Markdown has Welcome's text and links every work's page and Markdown", () => {
  const md = homeMarkdown();
  assert.deepEqual(h1s(md), ["# EV3"]);
  assert.ok(md.includes("Hello."));
  assert.ok(md.includes("I’m a creative technologist. I go by EV3 online."));
  // Welcome's in-app Sk3tch link becomes its page; the random pick and My Computer stay text.
  assert.ok(md.includes("[Sk3tch](https://www.ev3.art/work/sk3tch), an interactive glitch drawing program."));
  assert.ok(md.includes("or click here for a random piece."));
  assert.ok(md.includes("[Instagram](https://www.instagram.com/ev3_art/)"));
  const pages = new Set(Array.from(md.matchAll(/https:\/\/www\.ev3\.art\/work\/[a-z0-9-]+(?=\))/g), m => m[0]));
  assert.equal(pages.size, 19);
  for (const work of WORKS) assert.ok(md.includes(`(https://www.ev3.art/work/${work.slug}.md)`), work.slug);
});

test("SCOTT-997 B2: the home Markdown and llms.txt carry main's new Welcome text", () => {
  const md = homeMarkdown();
  for (const line of [
    "Hello.",
    "I’m a creative technologist. I go by EV3 online.",
    "I like to experiment and explore artistic expression with code.",
    "Sometimes I’ll come back up with something worth sharing.",
    "Sincerely,",
  ]) assert.ok(md.includes(line), `home Markdown lacks: ${line}`);
  // Welcome's Techtonic now opens its window, so for agents it links its work page, not the mint.
  assert.ok(md.includes("[Techtonic](https://www.ev3.art/work/techtonic), a long-form generative collection."));
  assert.ok(!md.includes("I explore art with code."));
  assert.ok(!md.includes("mallow.art/gumball"));
  assert.ok(llmsTxt().split("\n")[2].startsWith("> I’m a creative technologist. I go by EV3 online. "));
});

test("SCOTT-997: llms.txt follows llmstxt.org: H1, a summary, then each work's Markdown with its description", () => {
  const txt = llmsTxt();
  const lines = txt.split("\n");
  assert.equal(lines[0], "# EV3");
  assert.equal(lines[2], `> I’m a creative technologist. I go by EV3 online. Art portfolio of EV3 — generative and interactive works including techtonic, on being human, 3xGP, DUET, ITB, and R3MIX.`);
  assert.equal(h1s(txt).length, 1);
  assert.equal(txt.match(/\(https:\/\/www\.ev3\.art\/work\/[^)]*\.md\)/g)?.length, 19);
  for (const work of WORKS) {
    assert.ok(txt.includes(`- [${work.title}](https://www.ev3.art/work/${work.slug}.md): ${work.description}`), work.slug);
  }
  for (const heading of ["## Works", "## About", "## Optional"]) assert.ok(lines.includes(heading), heading);
  assert.ok(txt.includes("(https://www.ev3.art/llms-full.txt)"));
  assert.ok(txt.includes("(https://www.ev3.art/sitemap.xml)"));
});

test("SCOTT-997: llms-full.txt is the home Markdown then every work's, one H1 each", () => {
  const full = llmsFullTxt();
  assert.equal(h1s(full).length, 20);
  assert.ok(full.startsWith(homeMarkdown()));
  for (const work of WORKS) assert.ok(full.includes(workMarkdown(work)), work.slug);
});

test("SCOTT-997: robots.txt blocks training crawlers, allows the rest, and names the sitemap", () => {
  assert.equal(robotsTxt(), [
    "User-agent: GPTBot", "Disallow: /", "",
    "User-agent: ClaudeBot", "Disallow: /", "",
    "User-agent: CCBot", "Disallow: /", "",
    "User-agent: Applebot-Extended", "Disallow: /", "",
    "User-agent: *", "Allow: /", "Content-Signal: search=yes, ai-input=yes, ai-train=no", "",
    "Sitemap: https://www.ev3.art/sitemap.xml", "",
  ].join("\n"));
});

test("SCOTT-997: sitemap.xml lists home and every work, with each work's still, image files and videos", () => {
  const xml = sitemapXml();
  const locs = Array.from(xml.matchAll(/<loc>([^<]*)<\/loc>/g), m => m[1]);
  assert.deepEqual(locs, ["https://www.ev3.art/", ...WORKS.map(w => `https://www.ev3.art/work/${w.slug}`)]);
  for (const work of WORKS) assert.ok(xml.includes(`<image:loc>${absoluteUrl(work.still)}</image:loc>`), work.slug);
  const videos = WORKS.flatMap(w => w.items.filter(i => i.kind === "video" && i.url));
  assert.ok(videos.length > 0);
  assert.equal(xml.match(/<video:video>/g)?.length, videos.length);
  for (const field of ["thumbnail_loc", "title", "description", "content_loc"]) {
    assert.equal(xml.match(new RegExp(`<video:${field}>`, "g"))?.length, videos.length, field);
  }
  const terra = workBySlug("t3rra")!.items.find(i => i.kind === "image")!;
  assert.ok(xml.includes(`<image:loc>${terra.url}</image:loc>`));
  // Text is escaped: no bare ampersand anywhere.
  assert.ok(!/&(?!amp;|lt;|gt;|quot;|apos;)/.test(xml));
});

test("SCOTT-997: agentFile serves each path with its content type, Markdown with its HTML page, and nothing for an unknown one", () => {
  assert.equal(agentFile("robots.txt")?.contentType, "text/plain; charset=utf-8");
  assert.equal(agentFile("sitemap.xml")?.contentType, "application/xml; charset=utf-8");
  assert.equal(agentFile("llms.txt")?.body, llmsTxt());
  assert.equal(agentFile("llms-full.txt")?.contentType, "text/plain; charset=utf-8");
  assert.deepEqual(agentFile("index.md"), { contentType: "text/markdown; charset=utf-8", body: homeMarkdown(), canonical: "https://www.ev3.art/" });
  assert.deepEqual(agentFile("work/duet.md"), {
    contentType: "text/markdown; charset=utf-8", body: workMarkdown(workBySlug("duet")!), canonical: "https://www.ev3.art/work/duet",
  });
  for (const path of ["work/nope.md", "work/duet", "hello", "", "work/duet.md/x"]) assert.equal(agentFile(path), undefined, path);
});

test("work pages send Vary: Accept from middleware, which Vercel keeps on prerendered pages", () => {
  assert.equal(middlewareConfig.matcher, "/work/:slug");
  assert.equal(middleware().headers.get("vary"), "Accept");
});
