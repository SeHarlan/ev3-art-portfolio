// The files served for crawlers and agents (SCOTT-997), all generated from the works catalog:
// robots.txt, sitemap.xml, llms.txt, llms-full.txt and each page's Markdown. pages/api/agent serves
// them; next.config.js rewrites their public paths there.
import { SITE_URL, WORKS, Work, absoluteUrl, workBySlug, workUrl } from "../data/works"
import { homeMarkdown, llmsFullTxt, llmsTxt, workMarkdown } from "./markdown"

// Google-Extended stays allowed: it is also the token for grounding answers in Gemini, not only training.
const TRAINING_CRAWLERS = ["GPTBot", "ClaudeBot", "CCBot", "Applebot-Extended"]

/** Training crawlers blocked; search, retrieval and user-fetch agents and every other bot allowed. */
export const robotsTxt = (): string => [
  ...TRAINING_CRAWLERS.map(agent => `User-agent: ${agent}\nDisallow: /`),
  "User-agent: *\nAllow: /\nContent-Signal: search=yes, ai-input=yes, ai-train=no",
  `Sitemap: ${SITE_URL}/sitemap.xml`,
].join("\n\n") + "\n"

const xml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;")

const tag = (name: string, value: string) => `<${name}>${xml(value)}</${name}>`

/** A work's entry: its still and image files, and each video with its thumbnail. */
const sitemapEntry = (work: Work) => {
  const files = work.items.filter(item => item.url)
  const images = [work.still, ...files.filter(item => item.kind === "image").map(item => item.url!)]
  const videos = files.filter(item => item.kind === "video")
  return [
    "  <url>",
    `    ${tag("loc", workUrl(work))}`,
    ...images.map(image => `    <image:image>${tag("image:loc", absoluteUrl(image))}</image:image>`),
    ...videos.map(video => [
      "    <video:video>",
      `      ${tag("video:thumbnail_loc", absoluteUrl(video.thumb))}`,
      `      ${tag("video:title", video.title)}`,
      `      ${tag("video:description", work.description)}`,
      `      ${tag("video:content_loc", absoluteUrl(video.url!))}`,
      "    </video:video>",
    ].join("\n")),
    "  </url>",
  ].join("\n")
}

/** The home page and every work's page, with image and video entries. */
export const sitemapXml = (): string => [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">`,
  `  <url>\n    ${tag("loc", `${SITE_URL}/`)}\n  </url>`,
  ...WORKS.map(sitemapEntry),
  "</urlset>",
].join("\n") + "\n"

export interface AgentFile {
  contentType: string;
  body: string;
  /** A Markdown page's HTML page, absolute. */
  canonical?: string;
}

const TEXT = "text/plain; charset=utf-8"
const MARKDOWN = "text/markdown; charset=utf-8"

/** The file at a path under /api/agent/; none for an unknown one. */
export const agentFile = (path: string): AgentFile | undefined => {
  switch (path) {
    case "robots.txt": return { contentType: TEXT, body: robotsTxt() }
    case "sitemap.xml": return { contentType: "application/xml; charset=utf-8", body: sitemapXml() }
    case "llms.txt": return { contentType: TEXT, body: llmsTxt() }
    case "llms-full.txt": return { contentType: TEXT, body: llmsFullTxt() }
    case "index.md": return { contentType: MARKDOWN, body: homeMarkdown(), canonical: `${SITE_URL}/` }
  }
  const work = /^work\/([^/]+)\.md$/.exec(path)?.[1]
  const found = work !== undefined ? workBySlug(work) : undefined
  return found && { contentType: MARKDOWN, body: workMarkdown(found), canonical: workUrl(found) }
}
