import type { ReactNode } from 'react'
import Link from 'next/link'
import { formatLabel } from '@/lib/admin/forms'
import type { DashboardAnalytics, DashboardCall, PaginationMeta } from '@/lib/dashboard/types'
import type { ManagedTenantDetail, ManagedTenantSummary } from '@/lib/tenants/management'
import { GlossyBarChart, GlossyDonutChart, MonthlyCallVolumeChart } from '@/components/admin/3d-charts'
import { capabilityCards, featureCards, softClasses, technologyGroups } from './constants'
import {
  Badge,
  Distribution,
  DonutChart,
  EmptyState,
  InfoTip,
  LeadDetailPanel,
  LeadQueueList,
  PaginationControls,
  Panel,
  PanelHeader,
  PipelineFunnel,
  StatCard,
  percent,
} from './components'
import { ConversationsTable } from './_components/conversations-table'
import {
  InteractiveInsightList,
  InteractiveKpiGrid,
  InteractiveMetricStrip,
} from './_components/drilldown-widgets'

function buildBreakdown(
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
import { Icon } from './_components/icons'
import { CHART_HELP, METRIC_HELP } from './help'
import { btnPrimary, btnSecondary } from './_components/ui'

function plural(n: number, word: string) {
  return `${n.toLocaleString()} ${word}${n === 1 ? '' : 's'}`
}

function SectionBand({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <section className="space-y-2.5" aria-label={title}>
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200/70 px-0.5 pb-1.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">{title}</h2>
        {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
      </div>
      {children}
    </section>
  )
}

/* ───────────────────────── Overview ───────────────────────── */

export function OverviewTab({ analytics }: { analytics: DashboardAnalytics }) {
  const n = analytics.filteredCalls
  const positive = analytics.sentimentCounts.find((s) => s.label === 'positive')?.count ?? 0
  const topService = analytics.serviceCounts[0]

  if (!analytics.configured) {
    return (
      <EmptyState
        title="Conversation database not connected"
        description="Configure MongoDB for the platform (MONGODB_URI) or a tenant database URL to start recording conversations."
      />
    )
  }

  return (
    <div className="space-y-5">
      {/* Band 1: Key results (click any card/title to open DetailDrawer) */}
      <SectionBand title="Key results" subtitle="For the date range and filters above · click any card for details">
        <InteractiveKpiGrid
          items={[
            {
              id: 'conversations',
              icon: 'communications',
              tone: 'blue',
              label: 'Conversations',
              value: n.toLocaleString(),
              context: n !== analytics.totalCalls ? `of ${analytics.totalCalls.toLocaleString()} all time` : undefined,
              detail: 'chats with website visitors',
              tooltip: METRIC_HELP.conversations,
              drawer: {
                id: 'conversations',
                title: 'Conversations',
                subtitle: 'Total voice and text sessions matching current filters',
                value: n.toLocaleString(),
                context: n !== analytics.totalCalls ? `of ${analytics.totalCalls.toLocaleString()} all time` : 'all recorded sessions',
                tone: 'blue',
                help: METRIC_HELP.conversations,
                breakdownTitle: 'Top Visitor Intents',
                breakdown: buildBreakdown(analytics.intentCounts, n),
                actionHref: '/dashboard?tab=communications',
                actionLabel: 'Inspect all conversations →',
              },
            },
            {
              id: 'leads-captured',
              icon: 'user',
              tone: 'emerald',
              label: 'Leads captured',
              value: analytics.callsWithLead.toLocaleString(),
              context: `${percent(analytics.callsWithLead, n)}% of conversations`,
              detail: 'visitors who left contact details',
              progress: percent(analytics.callsWithLead, n),
              tooltip: METRIC_HELP.leadsCaptured,
              drawer: {
                id: 'leads-captured',
                title: 'Leads Captured',
                subtitle: 'Conversations where contact or company details were captured',
                value: analytics.callsWithLead.toLocaleString(),
                context: `${percent(analytics.callsWithLead, n)}% capture rate`,
                tone: 'emerald',
                help: METRIC_HELP.leadsCaptured,
                breakdownTitle: 'Lead Quality Mix',
                breakdown: buildBreakdown(analytics.leadQualityCounts, n),
                actionHref: '/dashboard?tab=leads',
                actionLabel: 'Open Lead Pipeline →',
              },
            },
            {
              id: 'hot-leads',
              icon: 'ready',
              tone: 'amber',
              label: 'Hot leads',
              value: analytics.hotLeads.toLocaleString(),
              context: `${percent(analytics.hotLeads, n)}% of conversations`,
              detail: 'ready to buy, contact these first',
              progress: percent(analytics.hotLeads, n),
              tooltip: METRIC_HELP.hotLeads,
              drawer: {
                id: 'hot-leads',
                title: 'Hot Leads',
                subtitle: 'High purchase-intent prospects prioritized by AI scoring',
                value: analytics.hotLeads.toLocaleString(),
                context: `${percent(analytics.hotLeads, n)}% of conversations`,
                tone: 'amber',
                help: METRIC_HELP.hotLeads,
                breakdownTitle: 'Urgency Distribution',
                breakdown: buildBreakdown(analytics.urgencyCounts, n),
                actionHref: '/dashboard?tab=leads&quality=hot',
                actionLabel: 'View hot leads →',
              },
            },
            {
              id: 'in-pipeline',
              icon: 'check',
              tone: 'violet',
              label: 'In pipeline',
              value: analytics.qualifiedPipeline.toLocaleString(),
              context: `${percent(analytics.qualifiedPipeline, n)}% of conversations`,
              detail: 'qualified, proposal or won',
              progress: percent(analytics.qualifiedPipeline, n),
              tooltip: METRIC_HELP.pipeline,
              drawer: {
                id: 'in-pipeline',
                title: 'In Pipeline',
                subtitle: 'Leads progressed to Qualified, Proposal, or Won',
                value: analytics.qualifiedPipeline.toLocaleString(),
                context: `${percent(analytics.qualifiedPipeline, n)}% progression rate`,
                tone: 'violet',
                help: METRIC_HELP.pipeline,
                breakdownTitle: 'Pipeline Stage Counts',
                breakdown: buildBreakdown(analytics.statusCounts, n),
                actionHref: '/dashboard?tab=leads',
                actionLabel: 'Manage pipeline stages →',
              },
            },
          ]}
        />
      </SectionBand>

      {/* Band 2: More metrics (click any metric for details) */}
      <SectionBand title="More metrics" subtitle="Readiness, tone, summary emails and follow-ups · click any figure for details">
        <InteractiveMetricStrip
          title="Operational metrics"
          items={[
            {
              id: 'readiness',
              title: 'Readiness score',
              subtitle: 'Weighted conversion readiness across active conversations',
              value: `${analytics.conversionReadiness}%`,
              context: 'sales-ready',
              tone: 'blue',
              help: METRIC_HELP.readiness,
              breakdownTitle: 'Readiness Inputs',
              breakdown: [
                { label: 'Hot leads (2x weight)', value: analytics.hotLeads },
                { label: 'Pipeline (qualified+)', value: analytics.qualifiedPipeline },
                { label: 'Captured leads', value: analytics.callsWithLead },
              ],
              actionHref: '/dashboard?tab=leads',
              actionLabel: 'Open Lead Pipeline →',
            },
            {
              id: 'avg-messages',
              title: 'Avg. messages',
              subtitle: 'Conversation depth per visitor session',
              value: String(analytics.averageMessages),
              context: 'per conversation',
              tone: 'slate',
              help: METRIC_HELP.averageMessages,
              actionHref: '/dashboard?tab=communications',
              actionLabel: 'Read transcripts →',
            },
            {
              id: 'positive-tone',
              title: 'Positive tone',
              subtitle: 'AI sentiment analysis across sessions',
              value: `${percent(positive, n)}%`,
              context: plural(positive, 'conversation'),
              tone: 'emerald',
              help: METRIC_HELP.positiveSentiment,
              breakdownTitle: 'Sentiment Breakdown',
              breakdown: buildBreakdown(analytics.sentimentCounts, n),
              actionHref: '/dashboard?tab=communications',
              actionLabel: 'Inspect conversations →',
            },
            {
              id: 'summary-emails',
              title: 'Summary emails',
              subtitle: 'Automated SMTP call recap delivery status',
              value: analytics.emailSent.toLocaleString(),
              context: analytics.emailFailures ? `${analytics.emailFailures.toLocaleString()} failed` : 'sent',
              tone: analytics.emailFailures ? 'rose' : 'emerald',
              help: METRIC_HELP.summaryEmails,
              breakdownTitle: 'Delivery Summary',
              breakdown: [
                { label: 'Delivered', value: analytics.emailSent },
                { label: 'Failed', value: analytics.emailFailures },
              ],
              actionHref: '/dashboard?tab=communications',
              actionLabel: 'Check delivery →',
            },
            {
              id: 'overdue-followups',
              title: 'Overdue follow-ups',
              subtitle: 'Open leads past their scheduled follow-up date',
              value: analytics.overdueFollowUps.toLocaleString(),
              context: `of ${analytics.openFollowUps.toLocaleString()} scheduled`,
              tone: analytics.overdueFollowUps > 0 ? 'rose' : 'emerald',
              help: METRIC_HELP.overdueFollowUps,
              actionHref: '/dashboard?tab=ai',
              actionLabel: 'Open follow-up queue →',
            },
            {
              id: 'top-service',
              title: 'Top service',
              subtitle: 'Most requested offering detected in conversations',
              value: topService ? topService.count.toLocaleString() : '—',
              context: topService ? formatLabel(topService.label) : 'none detected yet',
              tone: 'violet',
              help: METRIC_HELP.topService,
              breakdownTitle: 'Top Requested Services',
              breakdown: buildBreakdown(analytics.serviceCounts, n),
              actionHref: '/dashboard?tab=communications',
              actionLabel: 'Explore service requests →',
            },
          ]}
        />
      </SectionBand>

      {/* Band 3: Volume & Stage Funnel */}
      <SectionBand title="Volume & Pipeline Funnel" subtitle="Monthly call trend and sales stage conversion">
        <div className="grid gap-3 xl:grid-cols-[1.3fr_1fr]">
          <MonthlyCallVolumeChart
            title="Conversations by month"
            infoTooltip={CHART_HELP.monthlyVolume}
            items={analytics.monthlyCallVolume.map((item) => ({ label: item.label, value: item.count, color: '#0052ff' }))}
          />
          <PipelineFunnel items={analytics.statusCounts} total={n} help={CHART_HELP.pipelineFunnel} />
        </div>
      </SectionBand>

      {/* Band 4: Conversation Intelligence Dimensions */}
      <SectionBand title="Conversation Intelligence" subtitle="AI-classified lead quality, intent, sentiment, and geography">
        <div className="grid gap-3 xl:grid-cols-2">
          <DonutChart
            title="Lead quality"
            subtitle="How strong your leads are, as rated by the AI"
            items={analytics.leadQualityCounts}
            total={n}
            unit="conversations"
            infoTooltip={CHART_HELP.leadQuality}
          />
          <Distribution title="Why visitors got in touch" subtitle="Conversation intent" items={analytics.intentCounts} total={n} help={CHART_HELP.intent} />
          <Distribution title="Services requested" subtitle="Services mentioned in conversations" items={analytics.serviceCounts} total={n} help={CHART_HELP.serviceDemand} />
          <Distribution title="Visitor tone" subtitle="Sentiment of conversations" items={analytics.sentimentCounts} total={n} help={CHART_HELP.sentiment} />
          <Distribution title="Request type" subtitle="Category the AI assigned" items={analytics.categoryCounts} total={n} help={CHART_HELP.categories} />
          <Distribution title="Where leads come from" subtitle="Country the visitor gave" items={analytics.topCountries} total={n} help={CHART_HELP.geography} />
        </div>
      </SectionBand>
    </div>
  )
}

/* ───────────────────────── Leads ───────────────────────── */

export function LeadsTab({
  analytics,
  canEdit = true,
  leadPicked = false,
  showAnonymous = false,
  contactToggleHref,
  selectLeadHref,
}: {
  analytics: DashboardAnalytics
  canEdit?: boolean
  /** True when the visitor chose a lead (?selectedId); false when the newest one is shown by default. */
  leadPicked?: boolean
  showAnonymous?: boolean
  contactToggleHref: string
  selectLeadHref?: (id: string) => string
}) {
  const n = analytics.filteredCalls
  const hidden = analytics.hiddenAnonymous
  const listedLeads = analytics.pagination.filteredRecords

  const toggle =
    showAnonymous || hidden > 0 ? (
      <Link href={contactToggleHref} scroll={false} className={btnSecondary}>
        {showAnonymous ? 'Hide anonymous chats' : `Show anonymous chats (${hidden.toLocaleString()})`}
      </Link>
    ) : null

  return (
    <div className="space-y-4">
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          tone="emerald"
          icon="user"
          label="Leads captured"
          value={analytics.callsWithLead.toLocaleString()}
          context={`${percent(analytics.callsWithLead, n)}% of conversations`}
          detail="visitors who left contact details"
          progress={percent(analytics.callsWithLead, n)}
          tooltip={METRIC_HELP.leadsCaptured}
        />
        <StatCard
          tone="amber"
          icon="ready"
          label="Hot leads"
          value={analytics.hotLeads.toLocaleString()}
          detail="ready to buy, contact these first"
          tooltip={METRIC_HELP.hotLeads}
        />
        <StatCard
          tone="purple"
          icon="check"
          label="In pipeline"
          value={analytics.qualifiedPipeline.toLocaleString()}
          detail="qualified, proposal or won"
          tooltip={METRIC_HELP.pipeline}
        />
        <StatCard
          tone="rose"
          icon="clock"
          label="Overdue follow-ups"
          value={analytics.overdueFollowUps.toLocaleString()}
          context={`of ${analytics.openFollowUps.toLocaleString()} scheduled`}
          detail="past their follow-up date"
          tooltip={METRIC_HELP.overdueFollowUps}
        />
      </div>

      {/* Master–Detail CRM Workspace: compact queue on the left, sticky inspector on the right */}
      <SectionBand
        title="Lead Pipeline Workspace"
        subtitle={
          showAnonymous
            ? 'Showing all conversations — select any row to inspect and update status'
            : `${plural(listedLeads, 'visitor')} with contact details — select any lead to manage`
        }
      >
        <div className="grid gap-4 xl:grid-cols-[minmax(320px,0.9fr)_minmax(0,1.3fr)] xl:items-start">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
              <span className="text-xs font-semibold tabular-nums text-slate-500">
                {analytics.pagination.filteredRecords > 0
                  ? `Page ${analytics.pagination.page} of ${analytics.pagination.totalPages}`
                  : '0 matching records'}
              </span>
              {toggle}
            </div>

            {!showAnonymous && listedLeads === 0 && hidden > 0 ? (
              <EmptyState
                title="No leads with contact details yet"
                description={`${plural(hidden, 'conversation')} in this view ended without the visitor leaving any details.`}
                action={toggle}
              />
            ) : (
              <LeadQueueList
                calls={analytics.recentCalls}
                selectedId={analytics.selectedCall?.id}
                hrefFor={selectLeadHref}
                emptyTitle={analytics.pagination.totalRecords > 0 && analytics.pagination.filteredRecords === 0 ? 'Nothing matches these filters' : 'No leads yet'}
                emptyDescription="Try widening the filters or wait for new visitor inquiries."
                emptyAction={
                  analytics.pagination.totalRecords > 0 && analytics.pagination.filteredRecords === 0 ? (
                    <Link href="/dashboard?tab=leads" className={btnPrimary}>Clear filters</Link>
                  ) : undefined
                }
              />
            )}

            <PaginationControls pagination={analytics.pagination} />
          </div>

          <div className="xl:sticky xl:top-16">
            <LeadDetailPanel call={analytics.selectedCall} canEdit={canEdit} autoSelected={!leadPicked} />
          </div>
        </div>
      </SectionBand>
    </div>
  )
}

/* ───────────────────────── Communications ───────────────────────── */

export function CommunicationsTab({
  calls,
  pagination,
  canEdit = true,
}: {
  calls: DashboardCall[]
  pagination?: PaginationMeta
  canEdit?: boolean
}) {
  const isFiltered = pagination && pagination.totalRecords > 0 && pagination.filteredRecords === 0
  return (
    <SectionBand
      title="Conversation Intelligence Grid"
      subtitle="Newest first — click Inspect on any row for AI summary, key points, and transcript"
    >
      <div className="space-y-3">
        {pagination && pagination.filteredRecords > 0 && (
          <div className="flex items-center justify-between px-0.5 text-xs text-slate-500">
            <span>Showing {calls.length} of {pagination.filteredRecords.toLocaleString()} matching records</span>
            <span className="font-medium tabular-nums">Page {pagination.page} of {pagination.totalPages}</span>
          </div>
        )}

        {calls.length === 0 ? (
          <EmptyState
            title={isFiltered ? 'Nothing matches these filters' : 'No conversations yet'}
            description={
              isFiltered
                ? 'Try a wider date range, a shorter search, or reset the status and quality filters.'
                : 'Conversations appear here as soon as visitors start talking to your agent.'
            }
            action={
              isFiltered ? (
                <Link href="/dashboard?tab=communications" className={btnPrimary}>
                  Clear filters
                </Link>
              ) : undefined
            }
          />
        ) : (
          <ConversationsTable calls={calls} canEdit={canEdit} />
        )}

        {pagination && <PaginationControls pagination={pagination} />}
      </div>
    </SectionBand>
  )
}

/* ───────────────────────── AI ───────────────────────── */

export function AiTab({ analytics, canEdit = true }: { analytics: DashboardAnalytics; canEdit?: boolean }) {
  return (
    <div className="space-y-5">
      <SectionBand title="Suggestions and warnings" subtitle="Click any recommendation or risk alert to inspect details">
        <div className="grid gap-3.5 xl:grid-cols-2">
          <Panel>
            <PanelHeader
              title="Recommendations"
              icon="ai"
              description="What to do next, worked out from the conversations in view each time this page loads."
            />
            <div className="p-4 sm:p-5">
              <InteractiveInsightList
                items={analytics.aiRecommendations}
                tone="blue"
                actionHref="/dashboard?tab=leads"
                actionLabel="Open Lead Pipeline"
              />
            </div>
          </Panel>

          <Panel>
            <PanelHeader
              title="Risk signals"
              icon="warning"
              iconTone="rose"
              description="Things that could cost you leads: unhappy visitors, complaints, new leads untouched for over a day, and failed emails."
            />
            <div className="p-4 sm:p-5">
              <InteractiveInsightList
                items={analytics.riskSignals}
                tone="rose"
                actionHref="/dashboard?tab=communications"
                actionLabel="Inspect Conversations"
              />
            </div>
          </Panel>
        </div>
      </SectionBand>

      <SectionBand title="Priority Action Queue" subtitle="Open hot leads, high-urgency records, and due follow-ups">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
            <span className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
              Follow-up queue <InfoTip label="Follow-up queue" text={CHART_HELP.followUpQueue} align="left" />
            </span>
            <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 text-xs font-semibold text-[#0052ff]">
              {plural(analytics.followUpQueue.length, 'priority record')}
            </span>
          </div>
          {analytics.followUpQueue.length === 0 ? (
            <EmptyState
              title="You’re all caught up"
              description="No open hot leads, high-urgency conversations or scheduled follow-ups right now."
            />
          ) : (
            <ConversationsTable calls={analytics.followUpQueue} canEdit={canEdit} />
          )}
        </div>
      </SectionBand>
    </div>
  )
}

/* ───────────────────────── Capabilities (static product info) ───────────────────────── */

export function CapabilitiesTab() {
  return (
    <div className="space-y-5">
      <SectionBand title="Core Capabilities" subtitle="Voice engagement, lead operations, and executive reporting">
        <div className="grid gap-3.5 lg:grid-cols-3">
        {capabilityCards.map((card) => (
          <Panel key={card.title}>
            <PanelHeader title={card.title} description={card.summary} />
            <ul className="space-y-2 p-5 sm:p-6">
              {card.points.map((point) => (
                <li key={point} className="flex items-center gap-2 rounded-xl border border-slate-200/80 px-3.5 py-2.5 text-xs font-medium text-slate-800">
                  <Icon name="check" className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  {point}
                </li>
              ))}
            </ul>
          </Panel>
        ))}
        </div>
      </SectionBand>

      <SectionBand title="Feature Matrix" subtitle="Dashboard filters, management tools, and automation">
        <div className="grid gap-3.5 xl:grid-cols-3">
          {featureCards.map((card, index) => (
            <Panel key={card.title}>
              <PanelHeader
                title={card.title}
                actions={
                  <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${softClasses[index % softClasses.length]}`}>
                    {card.items.length} items
                  </span>
                }
              />
              <ul className="space-y-2 p-4 sm:p-5">
                {card.items.map((item) => (
                  <li key={item} className="rounded-xl border border-slate-200/80 px-3.5 py-2 text-xs leading-relaxed text-slate-700">
                    {item}
                  </li>
                ))}
              </ul>
            </Panel>
          ))}
        </div>
      </SectionBand>

      <SectionBand title="Platform Architecture" subtitle="Runtime, AI models, persistence, and delivery stack">
        <Panel>
          <PanelHeader title="Application stack" description="Runtime, AI, data and delivery tools behind the Support Agent." />
          <div className="grid gap-3.5 p-4 sm:p-5 md:grid-cols-2 xl:grid-cols-4">
            {technologyGroups.map((group) => (
              <div key={group.title} className="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700">{group.title}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </SectionBand>
    </div>
  )
}

/* ───────────────────────── Platform tenants ───────────────────────── */

function ConfigurationStatus({ label, detail, complete, optional }: { label: string; detail: string; complete: boolean; optional?: boolean }) {
  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-900">{label}</p>
          <p className="mt-1.5 break-words text-xs leading-relaxed text-slate-600">{detail}</p>
        </div>
        <Badge tone={complete ? 'good' : optional ? 'neutral' : 'warn'}>{complete ? 'Ready' : optional ? 'Optional' : 'Required'}</Badge>
      </div>
    </div>
  )
}

export function PlatformTenantsTab({ tenants }: { tenants: ManagedTenantSummary[] }) {
  const count = (pred: (t: ManagedTenantSummary) => boolean) => tenants.filter(pred).length
  const active = count((t) => t.status === 'active')
  const disabled = count((t) => t.status === 'disabled')
  const archived = count((t) => t.status === 'archived')
  const withKey = count((t) => t.hasOpenAiKey)
  const missingKey = tenants.length - withKey

  return (
    <div className="space-y-5">
      <SectionBand title="Platform Tenant Summary" subtitle="Registered accounts and OpenAI readiness across tenants">
        <Panel>
          <PanelHeader
            title="Tenant control center"
            icon="tenants"
            description="Open the dedicated Platform Admin console for lifecycle actions, subscriptions, and API usage telemetry."
            actions={
              <>
                <Link href="/admin/tenants?tab=tenants" className={btnSecondary}>Open Tenant Console</Link>
                <Link href="/admin/tenants?tab=create" className={btnPrimary}>+ Create tenant</Link>
              </>
            }
          />

          <div className="grid gap-3 p-4 sm:grid-cols-2 sm:p-5 md:grid-cols-4">
            <StatCard label="Total tenants" value={tenants.length} detail="registered accounts" icon="tenants" />
            <StatCard label="Active" value={active} detail="currently enabled" tone="emerald" icon="check" progress={percent(active, tenants.length)} />
            <StatCard label="Disabled" value={disabled} detail="temporarily disabled" tone="amber" icon="clock" />
            <StatCard label="Missing OpenAI key" value={missingKey} detail="need API setup" tone="rose" icon="warning" />
          </div>
        </Panel>
      </SectionBand>

      <SectionBand title="Status & Readiness Distribution" subtitle="Operating status and credential coverage">
        <div className="grid gap-3.5 xl:grid-cols-2">
          <GlossyDonutChart
            title="Tenant Status"
            subtitle="Accounts by operating status"
            total={tenants.length}
            unit="tenants"
            items={[
              { label: 'Active', value: active, color: '#10b981' },
              { label: 'Disabled', value: disabled, color: '#f59e0b' },
              { label: 'Archived', value: archived, color: '#64748b' },
            ]}
          />
          <GlossyBarChart
            title="Tenant Setup Readiness"
            totalLabel={plural(tenants.length, 'tenant')}
            total={tenants.length}
            infoTooltip="Tenants with OpenAI credentials configured vs. still missing a key."
            items={[
              { label: 'OpenAI key configured', value: withKey, color: '#0052ff' },
              { label: 'OpenAI key missing', value: missingKey, color: '#ea580c' },
            ]}
          />
        </div>
      </SectionBand>

      <SectionBand title="Tenant Directory" subtitle="Quick lookup — click Manage to configure domains, keys, and team">
        <Panel>
          <PanelHeader
            title="Tenant accounts"
            description="Open a tenant to configure domains, subscription, users and setup."
            actions={
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">{tenants.length} total</span>
            }
          />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left text-xs">
              <thead className="border-b border-slate-200/80 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th scope="col" className="px-5 py-3.5">Tenant</th>
                  <th scope="col" className="px-5 py-3.5">Allowed domains</th>
                  <th scope="col" className="px-5 py-3.5">Subscription</th>
                  <th scope="col" className="px-5 py-3.5">OpenAI key</th>
                  <th scope="col" className="px-5 py-3.5">Status</th>
                  <th scope="col" className="px-5 py-3.5 text-right"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {tenants.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-8 text-center text-slate-500">No tenants configured yet.</td>
                  </tr>
                ) : (
                  tenants.map((tenant) => (
                    <tr key={tenant.tenantId} className="transition-colors hover:bg-slate-50/80">
                      <td className="px-5 py-4">
                        <p className="text-sm font-semibold text-slate-950">{tenant.companyName}</p>
                        <p className="mt-0.5 font-mono text-xs text-slate-400">{tenant.tenantId}</p>
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        <span className="line-clamp-2 break-words">{tenant.domains.length ? tenant.domains.join(', ') : 'No domains'}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex flex-wrap gap-1.5">
                          <Badge tone={tenant.subscriptionStatus === 'active' || tenant.subscriptionStatus === 'trial' ? 'good' : 'warn'}>
                            {formatLabel(tenant.subscriptionStatus)}
                          </Badge>
                          <Badge tone="indigo">{formatLabel(tenant.subscriptionType)}</Badge>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <Badge tone={tenant.hasOpenAiKey ? 'good' : 'warn'}>{tenant.hasOpenAiKey ? 'Configured' : 'Missing'}</Badge>
                      </td>
                      <td className="px-5 py-4">
                        <Badge tone={tenant.status === 'active' ? 'good' : tenant.status === 'disabled' ? 'warn' : 'neutral'}>
                          {formatLabel(tenant.status)}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Link href={`/admin/tenants/${tenant.tenantId}`} className={`${btnPrimary} h-8 px-3.5`}>
                          Manage →
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Panel>
      </SectionBand>
    </div>
  )
}

/* ───────────────────────── Tenant configuration ───────────────────────── */

export function TenantConfigurationTab({ tenantId, detail }: { tenantId?: string | null; detail: ManagedTenantDetail | null }) {
  const targetId = detail?.tenant?.tenantId || tenantId
  const settingsHref = targetId ? `/admin/tenants/${targetId}` : '/admin/tenants'

  if (!detail) {
    return <EmptyState title="Tenant configuration unavailable" description="Configuration is not available for this account yet." />
  }

  const verifiedDomains = detail.domains.filter((d) => d.verificationStatus === 'verified')
  const email = detail.settings.emailNotifications

  return (
    <SectionBand title="Agent & Integration Readiness" subtitle="Summary of credentials, database, domain verification, and email alerts">
      <Panel>
        <PanelHeader
          title={detail.tenant.companyName}
          icon="configuration"
          description="Configure the agent persona, OpenAI credentials, lead database, SMTP alerts, domain verification and the website embed snippet."
          actions={<Link href={settingsHref} className={btnPrimary}>Open configuration →</Link>}
        />

        <div className="grid gap-3.5 p-4 sm:p-5 md:grid-cols-2">
          <ConfigurationStatus
            label="OpenAI key"
            detail={detail.openAiSecret ? `Stored as ${detail.openAiSecret.maskedValue}.` : 'No OpenAI key configured.'}
            complete={Boolean(detail.openAiSecret)}
          />
          <ConfigurationStatus
            label="Lead database"
            detail={detail.databaseUrlSecret ? `Stored as ${detail.databaseUrlSecret.maskedValue}.` : 'Using the platform database.'}
            complete={Boolean(detail.databaseUrlSecret)}
            optional
          />
          <ConfigurationStatus
            label="Verified domain"
            detail={verifiedDomains.length ? `${plural(verifiedDomains.length, 'verified domain')}.` : 'Domain verification is pending.'}
            complete={verifiedDomains.length > 0}
          />
          <ConfigurationStatus
            label="SMTP email"
            detail={
              email?.enabled
                ? detail.smtpPasswordSecret
                  ? `Enabled as ${detail.smtpPasswordSecret.maskedValue}.`
                  : 'SMTP is enabled but the password is not stored yet.'
                : 'Not enabled. Configure SMTP to email call summaries.'
            }
            complete={Boolean(email?.enabled && detail.smtpPasswordSecret)}
            optional={!email?.enabled}
          />
        </div>
      </Panel>
    </SectionBand>
  )
}
