import type { HelpContent } from '@/components/admin/help-tip'
import type { DashboardTabId } from './constants'

/**
 * Help text for every dashboard metric and chart: what it means, how it is
 * calculated, and what to do about it. Keep the "how" lines in step with
 * lib/dashboard/analytics.ts and lib/dashboard/insights.ts; they describe the
 * real calculation, not an approximation.
 *
 * "Shown" means conversations matching the date range and filters at the top.
 */
export const METRIC_HELP = {
  conversations: {
    what: 'Voice and text chats between your agent and website visitors.',
    how: 'Conversations updated in the selected date range that match the filters. The “of N” figure is the all-time total.',
    next: 'If this looks low, widen the date range or clear the filters.',
  },
  leadsCaptured: {
    what: 'Conversations where the visitor told the agent something about themselves.',
    how: 'Conversations with at least one of name, email, phone, company, country or reason for contact ÷ conversations shown.',
    next: 'If this is low, make the agent ask for an email earlier in Agent setup.',
  },
  hotLeads: {
    what: 'Visitors the AI judged ready to buy.',
    how: 'After each conversation the AI rates the lead hot, warm or cold from budget, timeline and buying intent. Hot ÷ conversations shown.',
    next: 'Contact these first: open Lead pipeline and filter Quality to Hot.',
  },
  pipeline: {
    what: 'Leads your team has moved forward to Qualified, Proposal or Won.',
    how: 'Conversations whose pipeline status is Qualified, Proposal or Won. Your team sets this status on each lead.',
    next: 'Update each lead’s status in Lead pipeline as deals progress, so this stays accurate.',
  },
  averageMessages: {
    what: 'How long conversations last.',
    how: 'All visitor and agent messages ÷ conversations shown.',
    next: 'Under 4 messages usually means visitors leave early. Read a few short ones in Conversations.',
  },
  readiness: {
    what: 'One score from 0 to 100% for how sales-ready your conversations are.',
    how: '(2 × hot leads + pipeline + leads captured) ÷ (4 × conversations). Hot leads count double.',
    next: 'Raise it by capturing more contact details and moving qualified leads forward.',
  },
  summaryEmails: {
    what: 'Recap emails sent to your team after conversations.',
    how: 'Conversations whose summary email was delivered. Failed sends are counted separately.',
    next: 'If any failed, check the email (SMTP) settings in Agent setup.',
  },
  overdueFollowUps: {
    what: 'Follow-ups whose scheduled date has passed.',
    how: 'Open leads (not Won or Lost) with a follow-up date in the past. Ignores the filters above.',
    next: 'Work through them in AI insights → Follow-up queue.',
  },
  positiveSentiment: {
    what: 'Conversations where the visitor sounded happy or satisfied.',
    how: 'The AI rates each conversation positive, neutral or negative. Positive ÷ conversations shown.',
    next: 'Read negative conversations in Conversations to spot recurring complaints.',
  },
  topService: {
    what: 'The service visitors ask about most.',
    how: 'Counts each service the AI detected in conversations shown and picks the most frequent.',
    next: 'Make sure the agent’s knowledge base answers questions about this service well.',
  },
} satisfies Record<string, HelpContent>

export const CHART_HELP = {
  monthlyVolume: {
    what: 'How many conversations your agent had each month.',
    how: 'Conversations grouped by the month they started, for the latest six months. The dashed line is the monthly average.',
    next: 'A sudden drop can mean the widget was removed from a page or a domain stopped being allowed.',
  },
  leadQuality: {
    what: 'How strong your leads are.',
    how: 'The AI rates each finished conversation hot, warm or cold. “Unknown” means it has not been rated yet, usually because the chat ended without enough detail.',
    next: 'A large Unknown share usually means many short anonymous chats.',
  },
  pipelineFunnel: {
    what: 'Where your leads are in the sales process.',
    how: 'Conversations by pipeline status: New, Reviewing, Qualified, Proposal, Won, Lost. New is the default until your team changes it.',
    next: 'Move leads out of New after you review them, so the funnel reflects reality.',
  },
  intent: {
    what: 'Why visitors started a conversation.',
    how: 'The AI picks one intent per conversation, such as buying interest, meeting request or support.',
    next: 'Lots of “Other” usually means chats ended before the visitor said what they wanted.',
  },
  sentiment: {
    what: 'The visitor’s tone across conversations.',
    how: 'The AI rates each conversation positive, neutral or negative.',
    next: 'Read negative conversations first; they often point to a gap in the agent’s answers.',
  },
  serviceDemand: {
    what: 'Which of your services visitors ask about.',
    how: 'Each service the AI detected in a conversation. One conversation can mention several services.',
    next: 'Use the top services to decide what to put first on your website and in the agent’s script.',
  },
  categories: {
    what: 'The type of request, as the AI classified it.',
    how: 'One category per conversation, such as web app or support. “Other” means no clear category.',
  },
  geography: {
    what: 'Where your leads come from.',
    how: 'The country visitors gave during the conversation. Conversations without a country are left out.',
  },
  urgency: {
    what: 'How soon visitors need help.',
    how: 'The AI rates urgency high, medium or low from the timeline the visitor mentioned. “Unknown” means no timeline was given.',
    next: 'High-urgency leads also appear in AI insights → Follow-up queue.',
  },
  followUpQueue: {
    what: 'The open leads most worth contacting next.',
    how: 'Open leads that are hot, high-urgency or have a follow-up date. Scheduled follow-ups come first, soonest due at the top. Shows up to 10.',
  },
} satisfies Record<string, HelpContent>

/** Short "how to use this page" guides shown under each page title. */
export const PAGE_GUIDES: Partial<Record<DashboardTabId, string[]>> = {
  overview: [
    'Start with “Needs attention”: each item links straight to the leads behind it.',
    'The four large numbers are your key results for the date range in the filter bar.',
    'Select the ⓘ next to any number or chart to see what it means and how it’s calculated.',
    'Use the filters to narrow everything on this page, for example to the last 7 days.',
  ],
  communications: [
    'Every conversation your agent had, newest first. Use search to find a name, email or company.',
    'Select Inspect on a row to read the AI summary, key points and the start of the transcript.',
    'Change a conversation’s pipeline status in the Inspect view, or select Lead to open it in Lead pipeline.',
  ],
  leads: [
    'The list shows visitors who left contact details. Use “Show anonymous chats” to include the rest.',
    'Select a lead in the list to open it in the lead panel.',
    'In the lead panel, set the status, owner, follow-up date and notes, then select Save lead plan.',
    'Set a follow-up date so the lead appears in AI insights → Follow-up queue when it’s due.',
  ],
  ai: [
    'Recommendations and risk signals are worked out from your conversation numbers each time the page loads.',
    'The follow-up queue lists the open leads to contact next, soonest due first.',
    'Open a lead from the queue to update its status or schedule the next follow-up.',
  ],
}
