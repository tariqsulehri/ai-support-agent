'use client'

import { Fragment, useState } from 'react'
import Link from 'next/link'
import { formatLabel } from '@/lib/admin/forms'
import type { DashboardCall } from '@/lib/dashboard/types'
import { LeadStarRating, LocalTime, OptimisticStatusForm } from '../client-controls'
import { Badge, toneForQuality, toneForSentiment, toneForUrgency } from './primitives'
import { btnPrimary, btnSecondary, cx } from './ui'
import { cardSurface } from '@/components/admin/surface'

function leadName(call: DashboardCall): string {
  return call.lead.name || call.lead.company || call.lead.email || 'Anonymous visitor'
}

function isFinalized(call: DashboardCall): boolean {
  return Boolean(call.finalizedAt || call.emailSent || call.emailError)
}

/**
 * Structured data-grid view for ConversationsTab. Keeps high scan density by
 * default and lets the user expand any row inline for AI summary, key points,
 * and transcript without leaving the table.
 */
export function ConversationsTable({
  calls,
  canEdit = true,
}: {
  calls: DashboardCall[]
  canEdit?: boolean
}) {
  const [expandedId, setExpandedId] = useState<string | null>(calls[0]?.id ?? null)

  return (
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
              const isOpen = expandedId === call.id
              const finalized = isFinalized(call)
              const contactLine = [call.lead.email, call.lead.phone, call.lead.country].filter(Boolean).join(' · ')
              return (
                <Fragment key={call.id}>
                  <tr
                    className={cx(
                      'transition-colors hover:bg-slate-50/80',
                      isOpen && 'bg-blue-50/35'
                    )}
                  >
                    <td className="px-4 py-3 align-middle">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-semibold text-slate-950">{leadName(call)}</span>
                        <LeadStarRating score={call.maturityScore} label={call.maturityLabel} />
                      </div>
                      <p className="mt-0.5 max-w-[220px] truncate text-xs text-slate-500">
                        {contactLine || 'No contact details'}
                      </p>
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
                          onClick={() => setExpandedId(isOpen ? null : call.id)}
                          aria-expanded={isOpen}
                          className={cx(btnSecondary, 'h-8 px-2.5')}
                        >
                          {isOpen ? 'Hide' : 'Inspect'}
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

                  {isOpen && (
                    <tr className="bg-slate-50/70">
                      <td colSpan={8} className="px-4 py-4">
                        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
                          <div className="space-y-2.5">
                            <div>
                              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">AI Summary</p>
                              <p className="rounded-lg border border-slate-200/80 bg-white p-3 text-xs leading-relaxed text-slate-700 shadow-2xs">
                                {call.summary}
                              </p>
                            </div>
                            {call.keyPoints.length > 0 && (
                              <div>
                                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Key Points</p>
                                <ul className="grid gap-1.5 sm:grid-cols-2">
                                  {call.keyPoints.slice(0, 4).map((point, idx) => (
                                    <li key={idx} className="flex items-start gap-1.5 rounded-lg border border-slate-200/80 bg-white p-2 text-xs text-slate-800">
                                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0052ff]" aria-hidden="true" />
                                      <span>{point}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>

                          <div className="space-y-2.5">
                            <div className="rounded-xl border border-slate-200/90 bg-white p-3">
                              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Transcript Preview ({call.messageCount})
                              </p>
                              {call.transcript.length === 0 ? (
                                <p className="text-xs italic text-slate-400">No transcript recorded.</p>
                              ) : (
                                <ol className="max-h-48 space-y-1.5 overflow-y-auto pr-1">
                                  {call.transcript.slice(0, 6).map((msg, i) => {
                                    const isUser = msg.role === 'user'
                                    return (
                                      <li key={i} className={cx('rounded-lg px-2.5 py-1.5 text-xs', isUser ? 'bg-slate-100 text-slate-900' : 'bg-blue-50 text-slate-800')}>
                                        <span className={cx('mr-1.5 font-semibold', isUser ? 'text-slate-600' : 'text-[#0052ff]')}>
                                          {isUser ? 'Visitor:' : 'Agent:'}
                                        </span>
                                        <span>{msg.content}</span>
                                      </li>
                                    )
                                  })}
                                </ol>
                              )}
                            </div>

                            <div className="rounded-xl border border-slate-200/90 bg-white p-3">
                              <OptimisticStatusForm callId={call.id} initialStatus={call.status} readOnly={!canEdit} />
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
