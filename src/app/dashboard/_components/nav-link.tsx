'use client'

import Link, { useLinkStatus } from 'next/link'
import { useEffect, type ComponentProps, type ReactNode } from 'react'

/**
 * Marks the document as "navigating" while any dashboard transition is in flight.
 * globals.css turns this into a top progress bar and dims the stale content, so a
 * click gets instant page-level feedback without a loading.tsx boundary.
 *
 * Do NOT add app/dashboard/loading.tsx back: with Next 15, a loading boundary on
 * this segment makes every search-param-only navigation (?tab=, filters) hang
 * forever in production builds. Counted so overlapping transitions don't clear
 * each other's flag.
 */
let pendingCount = 0
export function useNavigationPending(pending: boolean) {
  useEffect(() => {
    if (!pending) return
    pendingCount += 1
    document.documentElement.dataset.navPending = 'true'
    return () => {
      pendingCount = Math.max(0, pendingCount - 1)
      if (pendingCount === 0) delete document.documentElement.dataset.navPending
    }
  }, [pending])
}

/** Spinner inside the clicked link while the next server render is in flight. */
function PendingIndicator({ className = '' }: { className?: string }) {
  const { pending } = useLinkStatus()
  useNavigationPending(pending)
  return (
    <span
      aria-hidden="true"
      className={`h-3 w-3 shrink-0 rounded-full border-2 border-current border-t-transparent transition-opacity ${
        pending ? 'animate-spin opacity-70' : 'opacity-0'
      } ${className}`}
    />
  )
}

export function NavLink({
  children,
  active,
  className,
  activeClassName = '',
  inactiveClassName = '',
  showPending = true,
  ...props
}: ComponentProps<typeof Link> & {
  children: ReactNode
  active?: boolean
  activeClassName?: string
  inactiveClassName?: string
  showPending?: boolean
}) {
  return (
    <Link
      {...props}
      aria-current={active ? 'page' : undefined}
      className={`${className ?? ''} ${active ? activeClassName : inactiveClassName}`}
    >
      {children}
      {showPending && <PendingIndicator className="ml-auto" />}
    </Link>
  )
}
