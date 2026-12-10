// Whether art is on screen (SCOTT-1083): the mouse glitches and the live wallpaper stop
// their movement while it is.

/** Ms between checks for art while something that stops for it is moving. */
export const ART_CHECK_MS = 250
// Under this many CSS px a side isn't art (a visually hidden image is 1 px).
const ART_MIN_PX = 16
const ART_SELECTOR = ["img", "video", "iframe", "canvas"].map(tag => `main [data-window-part="content"] ${tag}`).join(", ")

/**
 * Whether art is up: an image, video, iframe or canvas in a window's content, not in a
 * minimized window (inert) nor a selection window's thumbs, nor under ART_MIN_PX a side (a
 * visually hidden image is 1 px).
 */
export const artShowing = () => Array.from(document.querySelectorAll(ART_SELECTOR)).some(el => {
  if (el.closest("[inert], [data-work-selector]")) return false
  const r = el.getBoundingClientRect()
  return r.width >= ART_MIN_PX && r.height >= ART_MIN_PX
})
