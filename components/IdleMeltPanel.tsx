import clsx from "clsx"
import { forwardRef, MutableRefObject, useEffect, useState } from "react"
import { DEFAULT_PARAMS, IdleMeltParams, METHODS, parseParams, SLIDERS } from "@/lib/idleMelt/params"
import Button from "./Button"
import type { IdleMeltStats } from "./IdleMelt"

// How often the readout updates, ms.
const READOUT_MS = 500

interface Readout { fps: number; worstMs: number; captureMs: number; capturesPerSec: number }

/** Frames a second and the slowest frame over each half second, with the overlay's capture timings. */
const useReadout = (statsRef: MutableRefObject<IdleMeltStats>): Readout => {
  const [readout, setReadout] = useState<Readout>({ fps: 0, worstMs: 0, captureMs: 0, capturesPerSec: 0 })
  useEffect(() => {
    let raf = 0
    let windowStart = performance.now()
    let last = windowStart
    let frames = 0
    let worst = 0
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      frames++
      worst = Math.max(worst, now - last)
      last = now
      if (now - windowStart >= READOUT_MS) {
        const stats = statsRef.current
        setReadout({
          fps: Math.round((frames * 1000) / (now - windowStart)),
          worstMs: Math.round(worst),
          captureMs: stats.captureMs,
          capturesPerSec: stats.captureTimes.filter(t => now - t < 2000).length / 2,
        })
        windowStart = now
        frames = 0
        worst = 0
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [statsRef])
  return readout
}

interface IdleMeltPanelProps {
  params: IdleMeltParams;
  onChange: (params: IdleMeltParams) => void;
  hold: boolean;
  onHoldChange: (hold: boolean) => void;
  onTrigger: () => void;
  statsRef: MutableRefObject<IdleMeltStats>;
}

/**
 * The idle melt's temporary tuning panel (SCOTT-1083 spike): a floating Win95 box outside
 * <main>, so the capture never sees it, and events inside it never count as activity. Deleted
 * if the spike is promoted.
 */
const IdleMeltPanel = forwardRef<HTMLDivElement, IdleMeltPanelProps>(({ params, onChange, hold, onHoldChange, onTrigger, statsRef }, ref) => {
  const [open, setOpen] = useState(true)
  const [pasted, setPasted] = useState("")
  const [status, setStatus] = useState("")
  const readout = useReadout(statsRef)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(params, null, 2))
      setStatus("Copied")
    } catch (e) {
      setStatus("Copy failed")
    }
  }

  const apply = () => {
    const next = parseParams(pasted, params)
    if (!next) return setStatus("Not JSON")
    onChange(next)
    setStatus("Applied")
  }

  return (
    <div
      ref={ref}
      data-idle-melt-panel
      className="fixed right-2 bottom-12 z-[9999] w-[260px] bg-windowsGray classic-border p95-chrome text-windowsText text-xs"
    >
      <div className="flex items-center justify-between bg-windowsHeader text-windowsTitleText px-1 h-[18px]">
        <p>Idle melt tuning</p>
        <Button className="h-[14px] min-w-[16px] px-1 text-windowsText" onClick={() => setOpen(o => !o)} aria-expanded={open}>
          <span>{open ? "–" : "+"}</span>
        </Button>
      </div>
      <div className="px-2 pt-1 tabular-nums" data-idle-melt-readout>
        <p className={clsx(readout.fps < 55 && "underline")}>{readout.fps} fps · worst {readout.worstMs} ms</p>
        <p>capture {readout.captureMs} ms · {readout.capturesPerSec}/s</p>
      </div>
      {open && (
        <div className="p-2 flex flex-col gap-1.5 max-h-[64vh] overflow-y-auto">
          <div className="flex gap-1" role="group" aria-label="Method">
            {METHODS.map(method => (
              <Button
                key={method}
                className={clsx("h-[20px] px-1.5 flex-1", { active: params.method === method })}
                aria-pressed={params.method === method}
                onClick={() => onChange({ ...params, method })}
              >
                <span>{method}</span>
              </Button>
            ))}
          </div>
          {SLIDERS.map(s => (
            <label key={s.key} className="grid grid-cols-[1fr_auto] gap-x-2 items-center">
              {s.group && <span className="col-span-2 font-bold pt-1">{s.group}</span>}
              <span>{s.label}</span>
              <span className="tabular-nums">{params[s.key]}</span>
              <input
                className="col-span-2"
                type="range"
                name={s.key}
                min={s.min}
                max={s.max}
                step={s.step}
                value={params[s.key]}
                onChange={e => onChange({ ...params, [s.key]: Number(e.target.value) })}
              />
            </label>
          ))}
          <label className="flex items-center gap-1.5">
            <input type="checkbox" checked={hold} onChange={e => onHoldChange(e.target.checked)} />
            <span>Keep running (ignore activity)</span>
          </label>
          <div className="flex flex-wrap gap-1">
            <Button className="h-[22px] px-2" onClick={onTrigger}><span>Trigger now</span></Button>
            <Button className="h-[22px] px-2" onClick={copy}><span>Copy values</span></Button>
            <Button className="h-[22px] px-2" onClick={() => onChange(DEFAULT_PARAMS)}><span>Reset</span></Button>
          </div>
          <textarea
            aria-label="Values to apply"
            className="h-[48px] font-mono text-[10px] p-1 border border-windowsDarkGray resize-y"
            placeholder="Paste copied values"
            value={pasted}
            onChange={e => setPasted(e.target.value)}
          />
          <div className="flex items-center gap-2">
            <Button className="h-[22px] px-2" onClick={apply}><span>Apply</span></Button>
            <span role="status">{status}</span>
          </div>
        </div>
      )}
    </div>
  )
})

IdleMeltPanel.displayName = "IdleMeltPanel"

export default IdleMeltPanel
