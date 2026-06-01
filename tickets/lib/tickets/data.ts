import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  MessageSquareWarning,
  type LucideIcon,
} from "lucide-react"

export type TicketStatus = "open" | "pending" | "resolved"
export type TicketPriority = "urgent" | "high" | "normal"

export type Ticket = {
  id: string
  subject: string
  customer: string
  status: TicketStatus
  priority: TicketPriority
  channel: "Email" | "Chat" | "Phone"
  updatedAt: string
  assignee: string
  summary: string
}

export const tickets: Ticket[] = [
  {
    id: "TCK-1048",
    subject: "Refund button disappears after retry",
    customer: "Northstar Outfitters",
    status: "open",
    priority: "urgent",
    channel: "Chat",
    updatedAt: "8 min ago",
    assignee: "Mira",
    summary:
      "Agent retries a failed refund and the confirmation action is no longer reachable by keyboard.",
  },
  {
    id: "TCK-1047",
    subject: "Invoice search returns stale results",
    customer: "Blue Harbor Labs",
    status: "pending",
    priority: "high",
    channel: "Email",
    updatedAt: "21 min ago",
    assignee: "Tomas",
    summary:
      "Slow search response replaces the newest query results in the billing panel.",
  },
  {
    id: "TCK-1046",
    subject: "Mobile drawer covers submit action",
    customer: "Cedar Clinic",
    status: "open",
    priority: "normal",
    channel: "Phone",
    updatedAt: "46 min ago",
    assignee: "Ada",
    summary:
      "Soft keyboard shifts the detail form and leaves the primary action hidden below the viewport.",
  },
  {
    id: "TCK-1045",
    subject: "Resolved ticket still selected after reload",
    customer: "Quartz Retail",
    status: "resolved",
    priority: "normal",
    channel: "Email",
    updatedAt: "1 hr ago",
    assignee: "Mira",
    summary:
      "Background refresh removes a row while focus remains on an action menu from the old row.",
  },
]

export const statusLabels: Record<TicketStatus, string> = {
  open: "Open",
  pending: "Pending",
  resolved: "Resolved",
}

export const priorityLabels: Record<TicketPriority, string> = {
  urgent: "Urgent",
  high: "High",
  normal: "Normal",
}

export const statusStyles: Record<TicketStatus, string> = {
  open: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300",
  pending:
    "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300",
  resolved:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300",
}

export const priorityStyles: Record<TicketPriority, string> = {
  urgent:
    "border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300",
  high: "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-900 dark:bg-orange-950/50 dark:text-orange-300",
  normal: "border-border bg-muted text-muted-foreground",
}

export const statusIcons: Record<TicketStatus, LucideIcon> = {
  open: AlertCircle,
  pending: Clock3,
  resolved: CheckCircle2,
}

const ticketStatusCounts = tickets.reduce<Record<TicketStatus, number>>(
  (counts, ticket) => ({
    ...counts,
    [ticket.status]: counts[ticket.status] + 1,
  }),
  {
    open: 0,
    pending: 0,
    resolved: 0,
  }
)

export const inboxStats = [
  { label: "Open", value: ticketStatusCounts.open, icon: MessageSquareWarning },
  { label: "Pending", value: ticketStatusCounts.pending, icon: Clock3 },
  {
    label: "Resolved today",
    value: ticketStatusCounts.resolved,
    icon: CheckCircle2,
  },
]
