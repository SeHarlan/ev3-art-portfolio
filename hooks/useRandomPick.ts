import { ArtPick, randomArtPick } from "@/data/groups"
import { useRef } from "react"

/** A random work, and maybe a piece of it, never the window this returned last time. */
export default function useRandomPick(): () => ArtPick {
  const lastPick = useRef<string>()
  return () => {
    const pick = randomArtPick(lastPick.current)
    lastPick.current = pick.windowKey
    return pick
  }
}
