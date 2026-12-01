// Serves lib/agentFiles.ts's files (SCOTT-997). next.config.js rewrites /robots.txt, /sitemap.xml,
// /llms.txt, /llms-full.txt, /index.md and /work/<slug>.md here, and / and /work/<slug> when the
// request accepts text/markdown.
import type { NextApiRequest, NextApiResponse } from "next"
import { agentFile } from "../../../lib/agentFiles"

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const path = ([] as string[]).concat(req.query.path ?? []).join("/")
  const file = agentFile(path)
  if (!file) {
    res.status(404).setHeader("Content-Type", "text/plain; charset=utf-8").send("Not found\n")
    return
  }
  res.setHeader("Content-Type", file.contentType)
  if (file.canonical) {
    // Markdown is a page's other representation, chosen by Accept: caches key on it, and search
    // engines index the HTML page rather than this as a duplicate.
    res.setHeader("Vary", "Accept")
    res.setHeader("Link", `<${file.canonical}>; rel="canonical"`)
  }
  res.status(200).send(file.body)
}
