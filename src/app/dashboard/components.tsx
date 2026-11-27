import Link from 'next/link'
import { formatLabel } from '@/lib/admin/forms'
import type { DashboardAnalytics, DashboardCall } from '@/lib/dashboard/types'
import { GlossyBarChart, GlossyDonutChart } from '@/components/admin/3d-charts'
import { chartColors, statusOptions, type CountItem } from './constants'
import { LeadManagementForm, LeadStarRating, LocalTime, OptimisticStatusForm } from './client-controls'
import { Badge, EmptyState, Panel, toneForQuality, toneForSentiment, toneForUrgency } from './_components/primitives'
import { btnPrimary, cx } from './_components/ui'
import { CARD_SHADOW_HOVER, cardHeaderBand, cardSurface } from '@/components/admin/surface'
import { HelpTip, type HelpInput } from '@/components/admin/help-tip'
import { InteractiveNeedsAttention, type AttentionSummaryItem } from './_components/drilldown-widgets'

// Barrel exports so tabs and other modules import from one place.
export { Badge, EmptyState, InfoTip, Panel, PanelHeader, StatCard, percent, toneForQuality } from './_components/primitives'
export { FilterBar, LeadStarRating, OptimisticStatusForm, PaginationControls, LocalTime } from './client-controls'

/* ───────────────────────── Helpers ───────────────────────── */

const utcFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'UTC',
})

/** Deterministic server-side date (UTC). Prefer <LocalTime> in rendered UI. */
export function formatDate(value: string): string {
  return utcFormatter.format(new Date(value))
}

export function isConversationFinalized(call: DashboardCall): boolean {
  return Boolean(call.finalizedAt || call.emailSent || call.emailError)
}

export function emailStatusLabel(call: DashboardCall): string {
  if (call.emailSent) return 'Email sent'
  if (call.emailError) return 'Email failed'
  return isConversationFinalized(call) ? 'Email skipped' : 'Email pending'
}

export function emailStatusTone(call: DashboardCall): 'good' | 'bad' | 'warn' | 'neutral' {
  if (call.emailSent) return 'good'
  if (call.emailError) return 'bad'
  return isConversationFinalized(call) ? 'neutral' : 'warn'
}

function leadDisplayName(call: DashboardCall): string {
  return call.lead.name || call.lead.company || call.lead.email || 'Anonymous visitor'
}

/* ───────────────────────── Hero ───────────────────────── */

/**
 * Overview summary shown inside the gradient page header: lead-capture card on the
 * left, pipeline and readiness figures on the right. No wrapper of its own.
 */
function countText(n: number, one: string, many: string) {
  return `${n.toLocaleString()} ${n === 1 ? one : many}`
}

/**
 * The Overview header's job: say what needs doing now and let the user click any
 * summary item to open the DetailDrawer with context and direct links.
 */
export function NeedsAttention({
  analytics,
  hrefs,
}: {
  analytics: DashboardAnalytics
  hrefs: { hotLeads: string; followUps: string; conversations: string }
}) {
  const items: AttentionSummaryItem[] = []
  if (analytics.overdueFollowUps > 0) {
    items.push({
      key: 'overdue',
      text: `${countText(analytics.overdueFollowUps, 'follow-up is', 'follow-ups are')} overdue`,
      href: hrefs.followUps,
      action: 'Open follow-up queue',
      tone: 'alert',
      detail: `${countText(analytics.overdueFollowUps, 'open lead has', 'open leads have')} a scheduled follow-up date that has already passed (out of ${analytics.openFollowUps.toLocaleString()} total scheduled).`,
      impact: 'Overdue follow-ups are the fastest source of lost deals. Contacting these leads restores response SLA.',
    })
  }
  if (analytics.hotLeads > 0) {
    items.push({
      key: 'hot',
      text: `${countText(analytics.hotLeads, 'hot lead', 'hot leads')} ready to contact`,
      href: hrefs.hotLeads,
      action: 'View hot leads',
      tone: 'warn',
      detail: `${countText(analytics.hotLeads, 'visitor was', 'visitors were')} classified by the AI as strong purchase intent in the selected period.`,
      impact: 'Hot leads have clear buying signals (budget, urgency, or project scope) and convert best when contacted immediately.',
    })
  }
  if (analytics.emailFailures > 0) {
    items.push({
      key: 'email',
      text: `${countText(analytics.emailFailures, 'summary email', 'summary emails')} failed to send`,
      href: hrefs.conversations,
      action: 'Check conversations',
      tone: 'alert',
      detail: `${countText(analytics.emailFailures, 'conversation recap email', 'conversation recap emails')} failed SMTP delivery.`,
      impact: 'Failed summary emails mean your team may miss real-time lead alerts. Verify SMTP settings in Agent setup.',
    })
  }
  if (analytics.overdueFollowUps === 0) {
    items.push({
      key: 'no-overdue',
      text:
        analytics.openFollowUps > 0
          ? `No overdue follow-ups (${countText(analytics.openFollowUps, 'scheduled', 'scheduled')})`
          : 'No follow-ups scheduled',
      href: hrefs.followUps,
      action: 'Open follow-up queue',
      tone: 'ok',
      detail:
        analytics.openFollowUps > 0
          ? `All ${analytics.openFollowUps.toLocaleString()} scheduled follow-ups are on track with no past-due dates.`
          : 'There are currently no overdue or scheduled follow-ups in the queue.',
      impact: 'Keeping follow-up dates current on qualified leads ensures predictable pipeline progression.',
    })
  }

  return <InteractiveNeedsAttention items={items} />
}

export type StripMetric = { label: string; value: string; context?: string; help: HelpInput }

/**
 * Secondary metrics as one quiet strip instead of more gradient tiles, so the four
 * key results above keep their weight. Each figure carries its own help tip.
 */
export function MetricStrip({ title, metrics }: { title: string; metrics: StripMetric[] }) {
  return (
    <section aria-label={title} className={cx('rounded-2xl px-4 py-3.5 sm:px-5', cardSurface)}>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 xl:grid-cols-6">
        {metrics.map((m, i) => (
          <div key={m.label} className="min-w-0">
            <dt className="flex items-center gap-1 text-xs font-medium text-slate-500">
              <span className="truncate">{m.label}</span>
              {/* Tips in the first columns open rightwards so they stay on screen. */}
              <HelpTip label={m.label} help={m.help} align={i % 3 === 0 ? 'left' : 'right'} />
            </dt>
            <dd className="mt-0.5 flex min-w-0 items-baseline gap-1.5">
              <span className="text-xl font-bold tabular-nums tracking-tight text-slate-900">{m.value}</span>
              {m.context && <span className="truncate text-xs text-slate-500" title={m.context}>{m.context}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/* ───────────────────────── Charts ───────────────────────── */

function toChartItems(items: CountItem[]) {
  return items.map((item, index) => ({
    label: formatLabel(item.label),
    value: item.count,
    color: chartColors[index % chartColors.length],
  }))
}

export function Distribution({
  title,
  subtitle,
  items,
  total,
  help,
}: {
  title: string
  subtitle?: string
  items: CountItem[]
  total: number
  help?: HelpInput
}) {
  return (
    <GlossyBarChart
      title={title}
      subtitle={subtitle}
      infoTooltip={help}
      totalLabel={`${items.length} group${items.length === 1 ? '' : 's'}`}
      total={total}
      variant="distribution"
      items={toChartItems(items)}
    />
  )
}

export function DonutChart({
  title,
  subtitle,
  items,
  total,
  unit = 'records',
  infoTooltip,
  showInsight = true,
}: {
  title: string
  subtitle?: string
  items: CountItem[]
  total: number
  unit?: string
  infoTooltip?: HelpInput
  showInsight?: boolean
}) {
  return (
    <GlossyDonutChart
      title={title}
      subtitle={subtitle}
      total={total}
      unit={unit}
      infoTooltip={infoTooltip}
      showInsight={showInsight}
      items={toChartItems(items.slice(0, 6))}
    />
  )
}

export function PipelineFunnel({ items, total, help }: { items: CountItem[]; total: number; help?: HelpInput }) {
  const ordered = statusOptions.map((status) => ({
    label: status,
    count: items.find((item) => item.label === status)?.count ?? 0,
  }))
  return (
    <GlossyBarChart
      title="Pipeline stages"
      subtitle="Leads by sales status"
      infoTooltip={help ?? 'Conversations by pipeline status, as a share of conversations matching the filters.'}
      total={total}
      variant="funnel"
      items={toChartItems(ordered)}
    />
  )
}

/* ───────────────────────── Communication cards ───────────────────────── */

export function LeadIdentity({ call }: { call: DashboardCall }) {
  const details = [call.lead.email, call.lead.phone, call.lead.country].filter(Boolean)
  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="truncate text-base font-bold tracking-tight text-[#133cb4]">{leadDisplayName(call)}</h3>
        <LeadStarRating score={call.maturityScore} label={call.maturityLabel} />
      </div>
      <p className="mt-0.5 truncate text-xs text-slate-500">{details.length ? details.join(' · ') : 'No contact details captured'}</p>
    </div>
  )
}

export function TranscriptPreview({ call, limit = 6 }: { call: DashboardCall; limit?: number }) {
  const messages = call.transcript.slice(0, limit)
  const remaining = Math.max(call.messageCount - messages.length, 0)

  if (messages.length === 0) {
    return <p className="text-xs italic text-slate-400">No transcript recorded for this conversation.</p>
  }

  return (
    <details className="group rounded-xl border border-slate-200/80 bg-slate-50/70">
      <summary className="flex cursor-pointer list-none items-center justify-between px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-slate-800 [&::-webkit-details-marker]:hidden">
        <span>Transcript · {call.messageCount} message{call.messageCount === 1 ? '' : 's'}</span>
        <span className="transition-transform group-open:rotate-180" aria-hidden="true">▾</span>
      </summary>
      <ol className="space-y-2 px-3.5 pb-3.5">
        {messages.map((message, index) => {
          const isUser = message.role === 'user'
          return (
            <li key={index} className={cx('flex', isUser ? 'justify-end' : 'justify-start')}>
              <div
                className={cx(
                  'max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed',
                  isUser ? 'rounded-tr-sm border border-slate-200 bg-white text-slate-900' : 'rounded-tl-sm border border-blue-100 bg-blue-50 text-slate-800'
                )}
              >
                <span className={cx('mb-0.5 block text-xs font-semibold', isUser ? 'text-slate-500' : 'text-[#0052ff]')}>
                  {isUser ? 'Visitor' : 'Agent'}
                </span>
                <p className="whitespace-pre-wrap break-words">{message.content}</p>
              </div>
            </li>
          )
        })}
        {remaining > 0 && (
          <li className="pt-1 text-center text-xs font-medium text-slate-400">
            + {remaining} more message{remaining === 1 ? '' : 's'} — open the lead workspace for the full transcript
          </li>
        )}
      </ol>
    </details>
  )
}

function MetaRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2 text-xs">
      <dt className="text-slate-500">{label}</dt>
      <dd className="min-w-0 truncate">{children}</dd>
    </div>
  )
}

export function CommunicationCard({ call, canEdit = true }: { call: DashboardCall; canEdit?: boolean }) {
  const finalized = isConversationFinalized(call)
  return (
    <article className={`transition-[border-color,box-shadow] hover:border-blue-200 ${cardSurface} ${CARD_SHADOW_HOVER}`}>
      {/* Header band: lead name + classification badges, per the app-wide card rule. */}
      <header className={`flex flex-col gap-2.5 rounded-t-2xl px-3.5 py-3 sm:px-4 lg:flex-row lg:items-center lg:justify-between ${cardHeaderBand}`}>
        <LeadIdentity call={call} />
        <div className="flex flex-wrap gap-1.5 lg:justify-end">
          <Badge tone={toneForQuality(call.leadQuality)}>{formatLabel(call.leadQuality)}</Badge>
          <Badge tone={toneForUrgency(call.urgency)}>{formatLabel(call.urgency)} urgency</Badge>
          <Badge tone={emailStatusTone(call)}>{emailStatusLabel(call)}</Badge>
          <Badge tone={finalized ? 'good' : 'warn'}>{finalized ? 'Finalized' : 'In progress'}</Badge>
        </div>
      </header>
      <div className="flex flex-col gap-3.5 p-3.5 sm:p-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 flex-1 space-y-2.5">

          <p className="rounded-lg border-l-4 border-l-[#0052ff] bg-slate-50 p-2.5 text-xs leading-relaxed text-slate-700">{call.summary}</p>

          {call.keyPoints.length > 0 && (
            <ul className="grid gap-1.5 text-xs sm:grid-cols-2">
              {call.keyPoints.slice(0, 4).map((point, i) => (
                <li key={i} className="flex items-start gap-1.5 rounded-lg border border-slate-200/80 p-2 text-slate-800">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0052ff]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}

          <TranscriptPreview call={call} />
        </div>

        <aside className="flex w-full shrink-0 flex-col gap-2.5 rounded-xl border border-slate-200/90 bg-slate-50/60 p-3.5 lg:w-72 2xl:w-80">
          <dl className="space-y-1.5">
            <MetaRow label="Created">
              <LocalTime iso={call.createdAt} className="font-medium text-slate-700" />
            </MetaRow>
            <MetaRow label="Intent">
              <span className="font-semibold text-slate-800">{formatLabel(call.intent)}</span>
            </MetaRow>
            <MetaRow label="Sentiment">
              <Badge tone={toneForSentiment(call.sentiment)}>{formatLabel(call.sentiment)}</Badge>
            </MetaRow>
            <MetaRow label="Category">
              <span className="font-semibold text-slate-800">{formatLabel(call.category)}</span>
            </MetaRow>
            {call.owner && (
              <MetaRow label="Owner">
                <span className="font-semibold text-slate-800">{call.owner}</span>
              </MetaRow>
            )}
          </dl>
          <div className="space-y-1.5 border-t border-slate-200/70 pt-2.5">
            <OptimisticStatusForm callId={call.id} initialStatus={call.status} readOnly={!canEdit} />
            <Link href={`/dashboard?tab=leads&selectedId=${call.id}`} className={cx(btnPrimary, 'w-full')}>
              Open lead workspace →
            </Link>
          </div>
        </aside>
      </div>
    </article>
  )
}

export function CommunicationList({
  calls,
  canEdit = true,
  emptyTitle = 'No conversations found',
  emptyDescription = 'No conversations match the current filters. Try widening the date range.',
  clearFiltersHref,
}: {
  calls: DashboardCall[]
  canEdit?: boolean
  emptyTitle?: string
  emptyDescription?: string
  clearFiltersHref?: string
}) {
  if (calls.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        action={
          clearFiltersHref ? (
            <Link href={clearFiltersHref} className={btnPrimary}>
              Clear filters
            </Link>
          ) : undefined
        }
      />
    )
  }
  return (
    <div className="space-y-4">
      {calls.map((call) => (
        <CommunicationCard key={call.id} call={call} canEdit={canEdit} />
      ))}
    </div>
  )
}

export function LeadQueueList({
  calls,
  selectedId,
  emptyTitle = 'No leads found',
  emptyDescription = 'No leads match the current filters.',
  emptyAction,
  hrefFor = (id) => `/dashboard?tab=leads&selectedId=${id}`,
}: {
  calls: DashboardCall[]
  selectedId?: string | null
  /** Link for selecting a lead; callers pass one that keeps the current filters, page and toggle. */
  hrefFor?: (id: string) => string
  emptyTitle?: string
  emptyDescription?: string
  emptyAction?: React.ReactNode
}) {
  if (calls.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} action={emptyAction} />
  }

  return (
    <div className={cx('divide-y divide-slate-100 overflow-hidden', cardSurface)}>
      {calls.map((call) => {
        const isSelected = selectedId === call.id
        const details = [call.lead.email, call.lead.phone, call.lead.country].filter(Boolean)
        return (
          <Link
            key={call.id}
            href={hrefFor(call.id)}
            scroll={false}
            aria-current={isSelected ? 'true' : undefined}
            className={cx(
              'block px-3.5 py-3 transition-colors hover:bg-slate-50/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0052ff]/40',
              isSelected && 'bg-blue-50/70 shadow-[inset_0_0_0_1px_rgba(0,82,255,0.35)]'
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className={cx('truncate text-sm font-bold tracking-tight', isSelected ? 'text-[#0052ff]' : 'text-slate-950')}>
                    {leadDisplayName(call)}
                  </span>
                  <LeadStarRating score={call.maturityScore} label={call.maturityLabel} />
                </div>
                <p className="mt-0.5 truncate text-xs text-slate-500">
                  {details.length ? details.join(' · ') : 'No contact details captured'}
                </p>
              </div>
              <LocalTime iso={call.createdAt} className="shrink-0 text-xs font-medium text-slate-400" />
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                <Badge tone={toneForQuality(call.leadQuality)}>{formatLabel(call.leadQuality)}</Badge>
                <Badge tone={toneForUrgency(call.urgency)}>{formatLabel(call.urgency)}</Badge>
                <Badge tone="neutral">{formatLabel(call.status)}</Badge>
              </div>
              <span className="text-xs font-medium tabular-nums text-slate-400">
                {call.messageCount} msg{call.messageCount === 1 ? '' : 's'}
              </span>
            </div>
          </Link>
        )
      })}
    </div>
  )
}

/* ───────────────────────── Lead workspace ───────────────────────── */

export function LeadDetailPanel({
  call,
  canEdit = true,
  autoSelected = false,
}: {
  call: DashboardCall | null
  canEdit?: boolean
  /** The newest lead was opened for you rather than chosen; say so, and how to switch. */
  autoSelected?: boolean
}) {
  if (!call) {
    return (
      <EmptyState
        title="No lead to show yet"
        description="When a visitor leaves contact details, their lead opens here so you can set its status, owner and follow-up."
      />
    )
  }

  const facts: Array<[string, string | null]> = [
    ['Email', call.lead.email],
    ['Phone', call.lead.phone],
    ['Company', call.lead.company],
    ['Country', call.lead.country],
    ['Intent', formatLabel(call.intent)],
    ['Category', formatLabel(call.category)],
  ]

  return (
    <Panel>
      <div className="flex flex-col gap-2.5 bg-gradient-to-r from-[#0052ff] to-[#1e3a8a] p-4 text-white sm:p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{leadDisplayName(call)}</h2>
          <LeadStarRating score={call.maturityScore} label={call.maturityLabel} />
        </div>
        <p className="max-w-2xl text-xs leading-relaxed text-blue-50">{call.lead.purpose || call.summary}</p>
        {autoSelected && (
          <p className="text-xs text-blue-100">
            Showing the first lead in the list. Select any other lead in the list to work on it instead.
          </p>
        )}
      </div>

      <div className="grid gap-4 p-4 sm:p-5 xl:grid-cols-2">
        <div className="space-y-3.5">
          <div className="flex flex-wrap gap-1.5">
            <Badge tone={toneForQuality(call.leadQuality)}>{formatLabel(call.leadQuality)}</Badge>
            <Badge tone={toneForUrgency(call.urgency)}>{formatLabel(call.urgency)} urgency</Badge>
            <Badge tone={emailStatusTone(call)}>{emailStatusLabel(call)}</Badge>
          </div>

          <dl className="grid gap-2 text-xs sm:grid-cols-2">
            {facts.map(([label, value]) => (
              <div key={label} className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-2.5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</dt>
                <dd className={cx('mt-0.5 break-words font-semibold', value ? 'text-slate-900' : 'text-slate-400')}>{value || 'Not captured'}</dd>
              </div>
            ))}
          </dl>

          {call.nextSteps.length > 0 && (
            <div>
              <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">AI next steps</h3>
              <ul className="space-y-1.5 text-xs">
                {call.nextSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-emerald-950">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <TranscriptPreview call={call} limit={call.transcript.length} />
        </div>

        <div className="space-y-4 rounded-xl border border-slate-200/90 bg-slate-50/50 p-4">
          <div>
            <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Pipeline status</h3>
            <OptimisticStatusForm callId={call.id} initialStatus={call.status} readOnly={!canEdit} />
          </div>
          <div className="border-t border-slate-200/70 pt-3.5">
            <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Management follow-up</h3>
            <LeadManagementForm
              key={call.id}
              callId={call.id}
              owner={call.owner}
              followUpAt={call.followUpAt}
              notes={call.notes}
              readOnly={!canEdit}
            />
          </div>

          {call.statusHistory.length > 0 && (
            <div className="border-t border-slate-200/70 pt-4">
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Status history</h3>
              <ol className="space-y-1.5 text-xs">
                {call.statusHistory
                  .slice(-5)
                  .reverse()
                  .map((item, i) => (
                    <li key={`${item.changedAt}-${i}`} className="flex items-center justify-between">
                      <span className="font-semibold text-slate-800">{formatLabel(item.status)}</span>
                      <LocalTime iso={item.changedAt} className="text-slate-400" />
                    </li>
                  ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </Panel>
  )
}

export function SkeletonCardList({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-4" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse space-y-4 rounded-2xl border border-slate-200/80 bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="h-5 w-40 rounded-md bg-slate-200" />
            <div className="h-4 w-20 rounded-full bg-slate-100" />
          </div>
          <div className="h-16 w-full rounded-xl bg-slate-100" />
          <div className="grid grid-cols-2 gap-2">
            <div className="h-8 rounded-lg bg-slate-100" />
            <div className="h-8 rounded-lg bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  )
}
