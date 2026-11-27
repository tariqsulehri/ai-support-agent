'use client'

import { useState } from 'react'
import Link from 'next/link'
import { formatLabel } from '@/lib/admin/forms'
import type { DashboardCall } from '@/lib/dashboard/types'
import { LeadStarRating, LocalTime, OptimisticStatusForm } from '../client-controls'
import { Badge, toneForQuality, toneForSentiment, toneForUrgency } from './primitives'
import { btnPrimary, btnSecondary, cx } from './ui'
import { cardSurface } from '@/components/admin/surface'
import { DetailDrawer } from '@/components/ui/detail-drawer'

function leadName(call: DashboardCall): string {
  return call.lead.name || call.lead.company || call.lead.email || 'Anonymous visitor'
}

function isFinalized(call: DashboardCall): boolean {
  return Boolean(call.finalizedAt || call.emailSent || call.emailError)
}

/**
 * Structured data-grid view for ConversationsTab. Clicking any title, row, or
 * Inspect button slides out the DetailDrawer with AI summary, key points,
 * full transcript preview, and status controls.
 */
export function ConversationsTable({
  calls,
  canEdit = true,
}: {
  calls: DashboardCall[]
  canEdit?: boolean
}) {
  const [selectedCall, setSelectedCall] = useState<DashboardCall | null>(null)

  return (
    <>
      <div className={cx('overflow-hidden', cardSurface)}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] text-left text-xs">
            <thead className="border-b border-slate-200/80 bg-slate-50/90 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th scope="col" className="px-4 py-3">Visitor / Lead</th>
                <th scope="col" className="px-4 py-3">Intent &amp; Category</th>
                <th scope="col" className="px-4 py-3">Quality &amp; Urgency</th>
                <th scope="col" className="px-4 py-3">Sentiment</th>
                <th scope="col" className="px-4 py-3">Status</th>
                <th scope="col" className="px-4 py-3 text-right">Msgs</th>
                <th scope="col" className="px-4 py-3">Created</th>
                <th scope="col" className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {calls.map((call) => {
                const isOpen = selectedCall?.id === call.id
                const finalized = isFinalized(call)
                const contactLine = [call.lead.email, call.lead.phone, call.lead.country].filter(Boolean).join(' · ')
                return (
                  <tr
                    key={call.id}
                    className={cx(
                      'transition-colors hover:bg-slate-50/80',
                      isOpen && 'bg-blue-50/40'
                    )}
                  >
                    <td className="px-4 py-3 align-middle">
                      <button
                        type="button"
                        onClick={() => setSelectedCall(call)}
                        className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052ff]/40 rounded"
                      >
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-semibold text-slate-950 group-hover:text-[#0052ff] group-hover:underline">
                            {leadName(call)}
                          </span>
                          <LeadStarRating score={call.maturityScore} label={call.maturityLabel} />
                        </div>
                        <p className="mt-0.5 max-w-[240px] truncate text-xs text-slate-500">
                          {contactLine || 'No contact details'}
                        </p>
                      </button>
                    </td>
                    <td className="px-4 py-3 align-middle">
                      <p className="font-semibold text-slate-800">{formatLabel(call.intent)}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{formatLabel(call.category)}</p>
                    </td>
                    <td className="px-4 py-3 align-middle">
                      <div className="flex flex-wrap gap-1">
                        <Badge tone={toneForQuality(call.leadQuality)}>{formatLabel(call.leadQuality)}</Badge>
                        <Badge tone={toneForUrgency(call.urgency)}>{formatLabel(call.urgency)}</Badge>
                      </div>
                    </td>
                    <td className="px-4 py-3 align-middle">
                      <Badge tone={toneForSentiment(call.sentiment)}>{formatLabel(call.sentiment)}</Badge>
                    </td>
                    <td className="px-4 py-3 align-middle">
                      <div className="flex flex-col gap-1">
                        <Badge tone={finalized ? 'good' : 'warn'}>{finalized ? 'Finalized' : 'In progress'}</Badge>
                        <span className="text-xs font-medium text-slate-500">{formatLabel(call.status)}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right align-middle font-semibold tabular-nums text-slate-800">
                      {call.messageCount}
                    </td>
                    <td className="px-4 py-3 align-middle text-slate-600 whitespace-nowrap">
                      <LocalTime iso={call.createdAt} />
                    </td>
                    <td className="px-4 py-3 text-right align-middle whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedCall(call)}
                          className={cx(btnSecondary, 'h-8 px-2.5')}
                        >
                          Inspect
                        </button>
                        <Link
                          href={`/dashboard?tab=leads&selectedId=${call.id}`}
                          className={cx(btnPrimary, 'h-8 px-2.5')}
                        >
                          Lead →
                        </Link>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      <DetailDrawer
        open={Boolean(selectedCall)}
        onClose={() => setSelectedCall(null)}
        title={selectedCall ? leadName(selectedCall) : ''}
        subtitle={
          selectedCall
            ? [selectedCall.lead.email, selectedCall.lead.phone, selectedCall.lead.country].filter(Boolean).join(' · ') ||
              'No contact details captured'
            : undefined
        }
        badge={
          selectedCall && (
            <LeadStarRating score={selectedCall.maturityScore} label={selectedCall.maturityLabel} />
          )
        }
        tone="blue"
        footer={
          selectedCall && (
            <>
              <button type="button" onClick={() => setSelectedCall(null)} className={btnSecondary}>
                Close
              </button>
              <Link href={`/dashboard?tab=leads&selectedId=${selectedCall.id}`} className={btnPrimary}>
                Open lead workspace →
              </Link>
            </>
          )
        }
      >
        {selectedCall && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              <Badge tone={toneForQuality(selectedCall.leadQuality)}>{formatLabel(selectedCall.leadQuality)}</Badge>
              <Badge tone={toneForUrgency(selectedCall.urgency)}>{formatLabel(selectedCall.urgency)} urgency</Badge>
              <Badge tone={toneForSentiment(selectedCall.sentiment)}>{formatLabel(selectedCall.sentiment)}</Badge>
              <Badge tone={isFinalized(selectedCall) ? 'good' : 'warn'}>
                {isFinalized(selectedCall) ? 'Finalized' : 'In progress'}
              </Badge>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">AI Summary</p>
              <p className="rounded-xl border-l-4 border-l-[#0052ff] bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
                {selectedCall.summary}
              </p>
            </div>

            {selectedCall.keyPoints.length > 0 && (
              <div>
                <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Key Points</p>
                <ul className="space-y-1.5">
                  {selectedCall.keyPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 rounded-xl border border-slate-200/80 bg-white p-2.5 text-xs text-slate-800">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0052ff]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <dl className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 text-xs">
              <div>
                <dt className="text-slate-500">Intent</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">{formatLabel(selectedCall.intent)}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Category</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">{formatLabel(selectedCall.category)}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Created</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  <LocalTime iso={selectedCall.createdAt} />
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Messages</dt>
                <dd className="mt-0.5 font-semibold tabular-nums text-slate-900">{selectedCall.messageCount}</dd>
              </div>
            </dl>

            <div className="rounded-xl border border-slate-200/90 bg-white p-3.5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Pipeline Status</p>
              <OptimisticStatusForm callId={selectedCall.id} initialStatus={selectedCall.status} readOnly={!canEdit} />
            </div>

            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Transcript ({selectedCall.messageCount} messages)
              </p>
              {selectedCall.transcript.length === 0 ? (
                <p className="text-xs italic text-slate-400">No transcript recorded for this conversation.</p>
              ) : (
                <ol className="space-y-2 rounded-xl border border-slate-200/80 bg-slate-50/60 p-3">
                  {selectedCall.transcript.map((msg, i) => {
                    const isUser = msg.role === 'user'
                    return (
                      <li
                        key={i}
                        className={cx(
                          'rounded-xl px-3 py-2 text-xs leading-relaxed',
                          isUser ? 'border border-slate-200 bg-white text-slate-900' : 'border border-blue-100 bg-blue-50 text-slate-800'
                        )}
                      >
                        <span className={cx('mb-0.5 block font-semibold', isUser ? 'text-slate-500' : 'text-[#0052ff]')}>
                          {isUser ? 'Visitor' : 'Agent'}
                        </span>
                        <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                      </li>
                    )
                  })}
                </ol>
              )}
            </div>
          </div>
        )}
      </DetailDrawer>
    </>
  )
}
