import { NextResponse } from "next/server"

// A work's URL also comes as Markdown (next.config.js rewrites), so caches must key on Accept.
// next.config.js headers can't do it here: on Vercel the prerendered page's own Vary replaces theirs.
export function middleware() {
  const response = NextResponse.next()
  response.headers.set("Vary", "Accept")
  return response
}

export const config = { matcher: "/work/:slug" }
