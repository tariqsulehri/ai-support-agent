'use client'

import { useState, type MouseEvent } from 'react'
import Link from 'next/link'
import { formatLabel } from '@/lib/admin/forms'
import type { DashboardAnalytics } from '@/lib/dashboard/types'
import { GradientStatTile, type GradientTone } from '@/components/admin/gradient-tile'
import type { HelpContent } from '@/components/admin/help-tip'
import { DetailDrawer, type DrawerTone } from '@/components/ui/detail-drawer'
import type { IconName } from './icons'
import { btnPrimary, btnSecondary, cx } from './ui'

export type BreakdownRow = {
  label: string
  value: string | number
  share?: number
}

export type DrawerMetricSpec = {
  id: string
  title: string
  subtitle?: string
  value: string | number
  context?: string
  tone: DrawerTone
  help: HelpContent
  breakdownTitle?: string
  breakdown?: BreakdownRow[]
  actionHref?: string
  actionLabel?: string
}

function isNestedInteractive(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  return Boolean(target.closest('button, a, input, select, textarea'))
}

function MetricDrawerBody({ spec }: { spec: DrawerMetricSpec }) {
  return (
    <div className="space-y-4">
      {/* Spotlight Value */}
      <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Current Value</p>
        <div className="mt-1 flex flex-wrap items-baseline gap-2">
          <span className="text-3xl font-bold tabular-nums tracking-tight text-slate-950">{spec.value}</span>
          {spec.context && <span className="text-xs font-medium text-slate-500">{spec.context}</span>}
        </div>
      </div>

      {/* Meaning, Calculation, Next Step */}
      <dl className="space-y-2.5 text-xs">
        <div className="rounded-xl border border-slate-200/80 bg-white p-3.5">
          <dt className="font-semibold uppercase tracking-wider text-slate-500">What it means</dt>
          <dd className="mt-1 leading-relaxed text-slate-800">{spec.help.what}</dd>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white p-3.5">
          <dt className="font-semibold uppercase tracking-wider text-slate-500">How it is calculated</dt>
          <dd className="mt-1 leading-relaxed text-slate-800">{spec.help.how}</dd>
        </div>
        {spec.help.next && (
          <div className="rounded-xl border border-blue-200/80 bg-blue-50/50 p-3.5">
            <dt className="font-semibold uppercase tracking-wider text-[#0052ff]">Recommended action</dt>
            <dd className="mt-1 leading-relaxed text-slate-800">{spec.help.next}</dd>
          </div>
        )}
      </dl>

      {/* Supporting Breakdown */}
      {spec.breakdown && spec.breakdown.length > 0 && (
        <div className="rounded-xl border border-slate-200/90 bg-white p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            {spec.breakdownTitle || 'Breakdown'}
          </p>
          <ul className="space-y-2.5">
            {spec.breakdown.map((row) => (
              <li key={row.label} className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="truncate font-medium text-slate-700">{row.label}</span>
                  <span className="shrink-0 font-semibold tabular-nums text-slate-950">
                    {row.value}
                    {typeof row.share === 'number' && (
                      <span className="ml-1.5 font-normal text-slate-400">({row.share}%)</span>
                    )}
                  </span>
                </div>
                {typeof row.share === 'number' && (
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#0052ff]"
                      style={{ width: `${Math.min(100, Math.max(0, row.share))}%` }}
                    />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export type InteractiveKpiItem = {
  id: string
  label: string
  value: string | number
  context?: string
  detail: string
  tone: GradientTone
  icon: IconName
  progress?: number
  tooltip: HelpContent
  drawer: DrawerMetricSpec
}

/**
 * Clickable KPI tile grid. Clicking any card or title opens the DetailDrawer
 * without interfering with the nested HelpTip button.
 */
export function InteractiveKpiGrid({
  items,
  columnsClass = 'grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4',
}: {
  items: InteractiveKpiItem[]
  columnsClass?: string
}) {
  const [selected, setSelected] = useState<DrawerMetricSpec | null>(null)

  const handleCardClick = (item: InteractiveKpiItem, event: MouseEvent<HTMLDivElement>) => {
    if (isNestedInteractive(event.target)) return
    setSelected(item.drawer)
  }

  return (
    <>
      <div className={cx('grid', columnsClass)}>
        {items.map((item) => (
          <div
            key={item.id}
            onClick={(e) => handleCardClick(item, e)}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !isNestedInteractive(e.target)) {
                e.preventDefault()
                setSelected(item.drawer)
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`Inspect ${item.label} details`}
            className="group cursor-pointer rounded-xl text-left outline-none focus-visible:ring-2 focus-visible:ring-[#0052ff] focus-visible:ring-offset-2"
          >
            <GradientStatTile
              label={item.label}
              value={item.value}
              context={item.context}
              detail={`${item.detail} · Click for details`}
              tone={item.tone}
              icon={item.icon}
              progress={item.progress}
              tooltip={item.tooltip}
            />
          </div>
        ))}
      </div>

      <DetailDrawer
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ''}
        subtitle={selected?.subtitle}
        tone={selected?.tone ?? 'blue'}
        footer={
          selected && (
            <>
              <button type="button" onClick={() => setSelected(null)} className={btnSecondary}>
                Close
              </button>
              {selected.actionHref && selected.actionLabel && (
                <Link href={selected.actionHref} className={btnPrimary}>
                  {selected.actionLabel}
                </Link>
              )}
            </>
          )
        }
      >
        {selected && <MetricDrawerBody spec={selected} />}
      </DetailDrawer>
    </>
  )
}

/**
 * Clickable secondary metrics strip. Clicking any metric opens the DetailDrawer.
 */
export function InteractiveMetricStrip({
  title,
  items,
}: {
  title: string
  items: DrawerMetricSpec[]
}) {
  const [selected, setSelected] = useState<DrawerMetricSpec | null>(null)

  return (
    <>
      <section
        aria-label={title}
        className="rounded-2xl border border-slate-200/90 bg-white px-4 py-3 shadow-[0_1px_2px_rgba(15,23,42,0.06),0_8px_24px_-6px_rgba(15,23,42,0.12)] sm:px-5"
      >
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 xl:grid-cols-6">
          {items.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelected(m)}
              className="group min-w-0 rounded-xl p-2 text-left transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052ff]/40"
            >
              <span className="flex items-center justify-between gap-1 text-xs font-medium text-slate-500 group-hover:text-[#0052ff]">
                <span className="truncate">{m.title}</span>
                <span aria-hidden="true" className="opacity-0 transition-opacity group-hover:opacity-100">→</span>
              </span>
              <span className="mt-0.5 flex min-w-0 items-baseline gap-1.5">
                <span className="text-xl font-bold tabular-nums tracking-tight text-slate-900">{m.value}</span>
                {m.context && (
                  <span className="truncate text-xs text-slate-500" title={m.context}>
                    {m.context}
                  </span>
                )}
              </span>
            </button>
          ))}
        </div>
      </section>

      <DetailDrawer
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ''}
        subtitle={selected?.subtitle}
        tone={selected?.tone ?? 'blue'}
        footer={
          selected && (
            <>
              <button type="button" onClick={() => setSelected(null)} className={btnSecondary}>
                Close
              </button>
              {selected.actionHref && selected.actionLabel && (
                <Link href={selected.actionHref} className={btnPrimary}>
                  {selected.actionLabel}
                </Link>
              )}
            </>
          )
        }
      >
        {selected && <MetricDrawerBody spec={selected} />}
      </DetailDrawer>
    </>
  )
}

export type AttentionSummaryItem = {
  key: string
  text: string
  href?: string
  action?: string
  tone: 'alert' | 'warn' | 'ok'
  detail: string
  impact: string
}

const ATTENTION_DOT = { alert: 'bg-rose-500', warn: 'bg-amber-500', ok: 'bg-emerald-500' } as const
const ATTENTION_DRAWER_TONE: Record<AttentionSummaryItem['tone'], DrawerTone> = {
  alert: 'rose',
  warn: 'amber',
  ok: 'emerald',
}

/**
 * Clickable "Needs attention" summary bar inside the Overview header.
 * Clicking any summary item opens the DetailDrawer with impact & next action.
 */
export function InteractiveNeedsAttention({
  items,
}: {
  items: AttentionSummaryItem[]
}) {
  const [selected, setSelected] = useState<AttentionSummaryItem | null>(null)

  return (
    <>
      <section aria-labelledby="needs-attention-title" className="rounded-xl bg-white p-3.5 text-slate-900 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <h2 id="needs-attention-title" className="text-sm font-semibold">Needs attention</h2>
          <span className="text-xs text-slate-400">Click any item for details</span>
        </div>
        <ul className="mt-2 grid gap-2 text-xs sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <li key={item.key}>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="flex w-full min-w-0 items-center justify-between gap-2 rounded-lg border border-slate-200/70 bg-slate-50/60 px-3 py-2 text-left transition-colors hover:border-blue-200 hover:bg-blue-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052ff]/40"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className={cx('h-2 w-2 shrink-0 rounded-full', ATTENTION_DOT[item.tone])} aria-hidden="true" />
                  <span className={cx('truncate font-medium', item.tone === 'ok' ? 'text-slate-600' : 'text-slate-900')}>
                    {item.text}
                  </span>
                </span>
                <span className="shrink-0 font-semibold text-[#0052ff]">Details →</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <DetailDrawer
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.text ?? ''}
        subtitle="Operational Attention Signal"
        tone={selected ? ATTENTION_DRAWER_TONE[selected.tone] : 'blue'}
        footer={
          selected && (
            <>
              <button type="button" onClick={() => setSelected(null)} className={btnSecondary}>
                Close
              </button>
              {selected.href && selected.action && (
                <Link href={selected.href} className={btnPrimary}>
                  {selected.action} →
                </Link>
              )}
            </>
          )
        }
      >
        {selected && (
          <div className="space-y-3 text-xs">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
              <p className="font-semibold uppercase tracking-wider text-slate-500">Summary</p>
              <p className="mt-1 leading-relaxed text-slate-800">{selected.detail}</p>
            </div>
            <div className="rounded-xl border border-blue-200/80 bg-blue-50/50 p-4">
              <p className="font-semibold uppercase tracking-wider text-[#0052ff]">Why it matters</p>
              <p className="mt-1 leading-relaxed text-slate-800">{selected.impact}</p>
            </div>
          </div>
        )}
      </DetailDrawer>
    </>
  )
}

/**
 * Clickable AI insight list (Recommendations & Risk Signals) that opens
 * a DetailDrawer explaining the signal and linking to the relevant view.
 */
export function InteractiveInsightList({
  items,
  tone,
  actionHref,
  actionLabel,
}: {
  items: string[]
  tone: 'blue' | 'rose'
  actionHref: string
  actionLabel: string
}) {
  const [selected, setSelected] = useState<string | null>(null)
  const styles = tone === 'blue' ? 'border-blue-200 bg-blue-50/60 hover:bg-blue-50' : 'border-rose-200 bg-rose-50/60 hover:bg-rose-50'
  const dot = tone === 'blue' ? 'bg-[#0052ff]' : 'bg-rose-500'

  return (
    <>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item}>
            <button
              type="button"
              onClick={() => setSelected(item)}
              className={cx(
                'flex w-full items-start justify-between gap-3 rounded-xl border px-4 py-3 text-left text-xs leading-relaxed text-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052ff]/40',
                styles
              )}
            >
              <span className="flex items-start gap-3">
                <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
                <span>{item}</span>
              </span>
              <span className="shrink-0 font-semibold text-[#0052ff]">Inspect →</span>
            </button>
          </li>
        ))}
      </ul>

      <DetailDrawer
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={tone === 'blue' ? 'AI Recommendation' : 'Risk Signal'}
        subtitle="Derived from current conversation aggregates and pipeline state"
        tone={tone === 'blue' ? 'blue' : 'rose'}
        footer={
          <>
            <button type="button" onClick={() => setSelected(null)} className={btnSecondary}>
              Close
            </button>
            <Link href={actionHref} className={btnPrimary}>
              {actionLabel} →
            </Link>
          </>
        }
      >
        {selected && (
          <div className="space-y-3 text-xs">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
              <p className="font-semibold uppercase tracking-wider text-slate-500">Signal Details</p>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900">{selected}</p>
            </div>
            <div className="rounded-xl border border-blue-200/80 bg-blue-50/50 p-4">
              <p className="font-semibold uppercase tracking-wider text-[#0052ff]">Suggested Next Step</p>
              <p className="mt-1 leading-relaxed text-slate-700">
                {tone === 'blue'
                  ? 'Review the prioritized leads matching this pattern and update their status or follow-up schedule.'
                  : 'Inspect the affected conversations or overdue records immediately to prevent lead drop-off.'}
              </p>
            </div>
          </div>
        )}
      </DetailDrawer>
    </>
  )
}

/**
 * Helper to build breakdown rows from DashboardAnalytics CountItems.
 */
export function buildBreakdown(
  items: DashboardAnalytics['statusCounts'],
  total: number,
  limit = 6
) {
  return items.slice(0, limit).map((it) => ({
    label: formatLabel(it.label),
    value: it.count.toLocaleString(),
    share: total > 0 ? Math.round((it.count / total) * 100) : 0,
  }))
}
