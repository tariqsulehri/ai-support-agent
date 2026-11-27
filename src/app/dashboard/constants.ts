import type { LeadStatus } from '@/lib/db/call-records'

export type DashboardTabId = 'overview' | 'communications' | 'leads' | 'ai' | 'capabilities' | 'configuration' | 'tenants'

export type CountItem = {
  label: string
  count: number
}

/**
 * One name per page: the sidebar label and the page title are the same string, so
 * the place you clicked is the place you land.
 */
export interface TabDefinition {
  id: DashboardTabId
  label: string
  /** One sentence under the title: what this page is for, in the user's words. */
  description: string
}

export const baseTabs: TabDefinition[] = [
  {
    id: 'overview',
    label: 'Overview',
    description: 'How your voice agent is performing: conversations, leads and what needs your attention.',
  },
  {
    id: 'communications',
    label: 'Conversations',
    description: 'Every chat your agent had, with the AI summary, key points and full transcript.',
  },
  {
    id: 'leads',
    label: 'Lead pipeline',
    description: 'Visitors who left contact details. Set each lead’s status, owner and next follow-up.',
  },
  {
    id: 'ai',
    label: 'AI insights',
    description: 'Suggestions and warnings based on your conversations, plus the leads to contact next.',
  },
  {
    id: 'capabilities',
    label: 'Capabilities',
    description: 'What the voice agent and this dashboard can do, and the technology behind them.',
  },
]

export const tenantConfigurationTab: TabDefinition = {
  id: 'configuration',
  label: 'Agent setup',
  description: 'Your company profile, API keys, database connection and the code to put the agent on your website.',
}

export const platformTenantTab: TabDefinition = {
  id: 'tenants',
  label: 'Tenants',
  description: 'All customer accounts: their status, subscription and agent setup.',
}

export const statusOptions: LeadStatus[] = ['new', 'reviewing', 'qualified', 'proposal', 'won', 'lost']
export const chartColors = ['#0052ff', '#6e19eb', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#3b82f6']
export const barClasses = ['bg-[#0052ff]', 'bg-[#6e19eb]', 'bg-cyan-500', 'bg-emerald-500', 'bg-amber-500', 'bg-fuchsia-500', 'bg-blue-500']
export const softClasses = [
  'border-blue-100 bg-blue-50 text-[#0052ff]',
  'border-purple-100 bg-purple-50 text-[#6e19eb]',
  'border-cyan-100 bg-cyan-50 text-cyan-800',
  'border-emerald-100 bg-emerald-50 text-emerald-800',
  'border-amber-100 bg-amber-50 text-amber-900',
  'border-fuchsia-100 bg-fuchsia-50 text-fuchsia-800',
  'border-blue-100 bg-blue-50 text-blue-800',
]

export const capabilityCards = [
  {
    title: 'Conversation Intelligence',
    summary: 'Turns completed voice-agent sessions into searchable management records.',
    points: ['Transcript review', 'Intent and category classification', 'Sentiment and urgency signals', 'AI-generated summaries and key points'],
  },
  {
    title: 'Lead Operations',
    summary: 'Keeps captured prospects moving through a simple sales workflow.',
    points: ['Lead detail workspace', 'Status updates and history', 'Owner assignment', 'Follow-up dates and notes'],
  },
  {
    title: 'Executive Reporting',
    summary: 'Surfaces high-level performance indicators for leadership decisions.',
    points: ['Completed calls and captured leads', 'Hot lead volume', 'Pipeline readiness', 'Readiness score and follow-up queue'],
  },
]

export const featureCards = [
  {
    title: 'Dashboard Features',
    items: ['Date-range, search, status, quality, and urgency filters', 'CSV export for filtered records', 'Lead quality, intent, service, country, and sentiment breakdowns', 'Communication timeline with transcript previews'],
  },
  {
    title: 'Management Tools',
    items: ['Lead status selector', 'Follow-up owner and due date fields', 'Management notes', 'AI next-step recommendations and risk signals'],
  },
  {
    title: 'Voice Agent Capabilities',
    items: ['Voice and text conversations', 'Lead capture fields', 'Multilingual response behavior', 'Email call-summary notifications'],
  },
]

export const technologyGroups = [
  {
    title: 'Frontend',
    items: ['Next.js App Router', 'React 19', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'AI And Voice',
    items: ['OpenAI chat completions', 'OpenAI Whisper transcription', 'OpenAI TTS', 'ElevenLabs TTS option'],
  },
  {
    title: 'Data And Messaging',
    items: ['MongoDB call records', 'Nodemailer SMTP delivery', 'Server Actions', 'CSV export route'],
  },
  {
    title: 'Validation And Tooling',
    items: ['Zod validation', 'ESLint', 'PostCSS', 'tsx CLI tools'],
  },
]
