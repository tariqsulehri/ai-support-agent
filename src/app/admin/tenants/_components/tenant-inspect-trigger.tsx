'use client'

import { useState } from 'react'
import Link from 'next/link'
import { formatLabel } from '@/lib/admin/forms'
import { DetailDrawer } from '@/components/ui/detail-drawer'
import { buttonClasses } from '@/components/admin/button-styles'
import { StatusBadge } from '@/components/admin/status-badge'

export type TenantInspectSummary = {
  tenantId: string
  companyName: string
  status: string
  domains: string[]
  subscriptionStatus: string
  subscriptionType: string
  billingCycle: string
  hasOpenAiKey: boolean
}

/**
 * Clickable tenant title trigger inside the Platform Admin table.
 * Clicking opens the DetailDrawer with tenant configuration readiness,
 * domains, subscription details, and a direct link to the tenant workspace.
 */
export function TenantInspectTrigger({ tenant }: { tenant: TenantInspectSummary }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052ff]/40 rounded"
      >
        <p className="font-semibold text-slate-950 group-hover:text-[#0052ff] group-hover:underline">
          {tenant.companyName}
        </p>
        <p className="font-mono text-xs text-slate-500">{tenant.tenantId}</p>
      </button>

      <DetailDrawer
        open={open}
        onClose={() => setOpen(false)}
        title={tenant.companyName}
        subtitle={`Tenant ID: ${tenant.tenantId}`}
        badge={<StatusBadge status={tenant.status} />}
        tone={tenant.status === 'active' ? 'emerald' : tenant.status === 'disabled' ? 'amber' : 'slate'}
        footer={
          <>
            <button type="button" onClick={() => setOpen(false)} className={buttonClasses('secondary', 'md')}>
              Close
            </button>
            <Link href={`/admin/tenants/${tenant.tenantId}`} className={buttonClasses('primary', 'md')}>
              Manage Tenant →
            </Link>
          </>
        }
      >
        <div className="space-y-4 text-xs">
          <dl className="grid grid-cols-2 gap-2.5 rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5">
            <div>
              <dt className="text-slate-500">Lifecycle Status</dt>
              <dd className="mt-1"><StatusBadge status={tenant.status} /></dd>
            </div>
            <div>
              <dt className="text-slate-500">OpenAI Key</dt>
              <dd className="mt-1 font-semibold text-slate-900">
                {tenant.hasOpenAiKey ? 'Configured' : 'Missing'}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Subscription Plan</dt>
              <dd className="mt-1 font-semibold text-slate-900">
                {formatLabel(tenant.subscriptionType)} ({formatLabel(tenant.subscriptionStatus)})
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Billing Cycle</dt>
              <dd className="mt-1 font-semibold text-slate-900">{formatLabel(tenant.billingCycle)}</dd>
            </div>
          </dl>

          <div className="rounded-xl border border-slate-200/90 bg-white p-3.5">
            <p className="mb-2 font-semibold uppercase tracking-wider text-slate-500">
              Allowed Domains ({tenant.domains.length})
            </p>
            {tenant.domains.length === 0 ? (
              <p className="text-slate-400">No domains assigned yet.</p>
            ) : (
              <ul className="space-y-1.5">
                {tenant.domains.map((domain) => (
                  <li key={domain} className="rounded-lg border border-slate-200/80 bg-slate-50/60 px-2.5 py-1.5 font-mono text-slate-800">
                    {domain}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </DetailDrawer>
    </>
  )
}
