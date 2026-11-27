'use client'

import { useEffect, useId, useRef, useState } from 'react'

/** Structured help: what a number means, how it is calculated, what to do about it. */
export type HelpContent = { what: string; how?: string; next?: string }
/** Plain strings stay supported for callers that only need a one-line explanation. */
export type HelpInput = string | HelpContent

function toContent(help: HelpInput): HelpContent {
  return typeof help === 'string' ? { what: help } : help
}

const TRIGGER_TONES = {
  light: 'text-slate-400 hover:text-slate-700 focus-visible:ring-[#0052ff]/40',
  onColor: 'text-white/75 hover:text-white focus-visible:ring-white/60',
} as const

/**
 * Info button with a help popover. Opens on hover for mouse users and toggles on
 * click/tap for touch and keyboard users; Escape or a click elsewhere closes it.
 * The panel is a disclosure (aria-expanded/aria-controls), so screen readers reach
 * the full text instead of a truncated label.
 */
export function HelpTip({
  label,
  help,
  tone = 'light',
  align = 'right',
}: {
  /** Name of the metric or chart, used as the panel title and accessible name. */
  label: string
  help: HelpInput
  tone?: keyof typeof TRIGGER_TONES
  /** Which edge of the button the panel lines up with; use 'left' near the left edge of the page. */
  align?: 'left' | 'right'
}) {
  const [open, setOpen] = useState(false)
  const [pinned, setPinned] = useState(false)
  const panelId = useId()
  const rootRef = useRef<HTMLSpanElement>(null)
  const content = toContent(help)

  useEffect(() => {
    if (!open) return
    const close = () => {
      setOpen(false)
      setPinned(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <span
      ref={rootRef}
      className="relative inline-flex shrink-0 normal-case tracking-normal"
      // Hover only for a real mouse: touch taps also emit enter events, which would
      // fight the click toggle below.
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse' && !pinned) setOpen(true)
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse' && !pinned) setOpen(false)
      }}
    >
      <button
        type="button"
        aria-label={`What is ${label}?`}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          // A click pins the panel open (touch, keyboard); a second click closes it.
          const next = !(open && pinned)
          setOpen(next)
          setPinned(next)
        }}
        className={`rounded-full p-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 ${TRIGGER_TONES[tone]}`}
      >
        <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 100-2 1 1 0 000 2zm.75 3.5a.75.75 0 00-1.5 0v3a.75.75 0 001.5 0v-3z" clipRule="evenodd" />
        </svg>
      </button>

      {/* pt instead of mt keeps the hover bridge between button and panel unbroken. */}
      <span
        id={panelId}
        hidden={!open}
        className={`absolute top-full z-50 w-72 max-w-[calc(100vw-2rem)] pt-1.5 ${align === 'right' ? 'right-0' : 'left-0'}`}
      >
        <span className="block rounded-xl bg-slate-900 p-3.5 text-left text-xs leading-relaxed text-slate-200 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.45)]">
          <span className="block text-[13px] font-semibold text-white">{label}</span>
          <span className="mt-1 block">{content.what}</span>
          {content.how && (
            <span className="mt-2.5 block border-t border-white/10 pt-2.5">
              <span className="block font-semibold text-slate-400">How it’s calculated</span>
              <span className="block">{content.how}</span>
            </span>
          )}
          {content.next && (
            <span className="mt-2.5 block rounded-lg bg-white/[0.07] px-2.5 py-2">
              <span className="block font-semibold text-sky-300">What to do</span>
              <span className="block text-slate-100">{content.next}</span>
            </span>
          )}
        </span>
      </span>
    </span>
  )
}
