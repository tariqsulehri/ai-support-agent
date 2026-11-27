'use client'

import { useEffect, useId, type ReactNode } from 'react'
import { cardHeaderBand } from '@/components/admin/surface'

export type DrawerTone = 'blue' | 'emerald' | 'amber' | 'rose' | 'violet' | 'slate'

const STRIPE_TONES: Record<DrawerTone, string> = {
  blue: 'from-[#0052ff] via-[#1d4ed8] to-[#133cb4]',
  emerald: 'from-emerald-600 via-emerald-700 to-teal-700',
  amber: 'from-amber-600 via-orange-600 to-orange-700',
  rose: 'from-rose-600 via-rose-700 to-rose-800',
  violet: 'from-violet-600 via-violet-700 to-indigo-800',
  slate: 'from-slate-600 via-slate-700 to-slate-800',
}

/**
 * Reusable accessible slide-over side panel (`role="dialog"`, `aria-modal="true"`).
 * Closes on Escape or backdrop click and locks background scroll while open.
 */
export function DetailDrawer({
  open,
  onClose,
  title,
  subtitle,
  badge,
  tone = 'blue',
  footer,
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  subtitle?: ReactNode
  badge?: ReactNode
  tone?: DrawerTone
  footer?: ReactNode
  children: ReactNode
}) {
  const headingId = useId()

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby={headingId}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/40 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sliding Side Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-border bg-surface text-content-1 shadow-2xl sm:max-w-xl">
        <div className={`h-1.5 w-full shrink-0 bg-gradient-to-r ${STRIPE_TONES[tone]}`} aria-hidden="true" />

        <header className={`flex shrink-0 items-start justify-between gap-3 px-5 py-4 ${cardHeaderBand}`}>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 id={headingId} className="text-base font-bold tracking-tight text-slate-950 sm:text-lg">
                {title}
              </h2>
              {badge}
            </div>
            {subtitle && <p className="mt-1 text-xs leading-relaxed text-slate-600">{subtitle}</p>}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details panel"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-2xs transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052ff]/40"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">{children}</div>

        {footer && (
          <footer className="flex shrink-0 flex-wrap items-center justify-end gap-2.5 border-t border-slate-200/90 bg-slate-50/90 px-5 py-3">
            {footer}
          </footer>
        )}
      </aside>
    </div>
  )
}
