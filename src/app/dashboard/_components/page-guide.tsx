'use client'

import { useEffect, useId, useState } from 'react'

const storageKey = (page: string) => `dashboard.guide.${page}`

/**
 * "How to use this page" disclosure for the gradient page header. Collapsed by
 * default so returning users keep a compact header; if someone opens it, that
 * choice is remembered per page (per browser).
 */
export function PageGuide({ page, steps }: { page: string; steps: string[] }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  useEffect(() => {
    try {
      if (window.localStorage.getItem(storageKey(page)) === 'open') setOpen(true)
    } catch {
      // Storage blocked (private mode, policy): the guide just starts collapsed.
    }
  }, [page])

  const toggle = () => {
    const next = !open
    setOpen(next)
    try {
      window.localStorage.setItem(storageKey(page), next ? 'open' : 'closed')
    } catch {
      // Not persisting is fine.
    }
  }

  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="inline-flex items-center gap-1.5 rounded-lg px-1.5 py-1 -ml-1.5 text-xs font-semibold text-white/90 underline decoration-white/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM8.94 6.94a.75.75 0 11-1.061-1.061 3 3 0 112.871 5.026v.345a.75.75 0 01-1.5 0v-.5c0-.72.57-1.172 1.081-1.287A1.5 1.5 0 108.94 6.94zM10 15a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
        </svg>
        {open ? 'Hide page guide' : 'How to use this page'}
        <svg className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 011.06 0L10 11.94l3.72-3.72a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.22 9.28a.75.75 0 010-1.06z" clipRule="evenodd" />
        </svg>
      </button>

      <ol id={panelId} hidden={!open} className="mt-2 grid max-w-4xl gap-x-6 gap-y-2 rounded-xl bg-white p-3.5 text-xs leading-relaxed text-slate-700 shadow-sm sm:grid-cols-2">
        {steps.map((step, i) => (
          <li key={step} className="flex gap-2.5">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0052ff]/10 text-xs font-bold tabular-nums text-[#0052ff]" aria-hidden="true">
              {i + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
