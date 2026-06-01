import Link from "next/link"
import {
  Bell,
  Boxes,
  Inbox,
  LayoutDashboard,
  LifeBuoy,
  Search,
  Settings,
  UserRound,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { TicketEditForm } from "./_components/ticket-edit-form"
import {
  inboxStats,
  priorityLabels,
  priorityStyles,
  statusIcons,
  statusLabels,
  statusStyles,
  tickets,
} from "@/lib/tickets/data"

const navItems = [
  { label: "Inbox", icon: Inbox, href: "/console", active: true },
  { label: "Dashboard", icon: LayoutDashboard, active: false },
  { label: "Support", icon: LifeBuoy, active: false },
  { label: "Settings", icon: Settings, active: false },
]

export default function ConsolePage() {
  const selectedTicket = tickets[0]

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <div className="grid min-h-dvh lg:grid-cols-[232px_minmax(0,1fr)]">
        <aside className="border-b bg-muted/30 px-4 py-4 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between gap-3 lg:block">
            <Link
              href="/console"
              className="flex items-center gap-2 text-sm font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              aria-label="React UI Bug Gym console home"
            >
              <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Boxes className="size-4" aria-hidden="true" />
              </span>
              <span>Ticket Console</span>
            </Link>
            <Button variant="ghost" size="icon" aria-label="Notifications">
              <Bell aria-hidden="true" />
            </Button>
          </div>

          <nav aria-label="Console" className="mt-5 flex gap-1 overflow-x-auto lg:block lg:space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon

              const className = cn(
                "flex h-9 shrink-0 items-center gap-2 rounded-md px-3 text-sm font-medium outline-none transition focus-visible:ring-3 focus-visible:ring-ring/50 lg:w-full",
                item.active
                  ? "bg-background text-foreground shadow-sm"
                  : "cursor-not-allowed text-muted-foreground opacity-70"
              )

              if (item.active) {
                return (
                  <Link
                    key={item.label}
                    href={item.href ?? "/console"}
                    aria-current="page"
                    className={className}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {item.label}
                  </Link>
                )
              }

              return (
                <button
                  key={item.label}
                  type="button"
                  disabled
                  className={className}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className="mt-6 hidden rounded-md border bg-background p-3 text-sm text-muted-foreground lg:block">
            <p className="font-medium text-foreground">Phase B scope</p>
            <p className="mt-1 leading-5">
              Static ticket data, editable detail form, and MSW-backed save states.
            </p>
          </div>
        </aside>

        <section className="min-w-0">
          <header className="flex flex-col gap-4 border-b px-5 py-4 sm:flex-row sm:items-center sm:justify-between lg:px-6">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Support operations</p>
              <h1 className="text-2xl font-semibold">Ticket inbox</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" aria-label="Search tickets">
                <Search aria-hidden="true" />
              </Button>
              <Button variant="outline" size="icon" aria-label="Agent profile">
                <UserRound aria-hidden="true" />
              </Button>
            </div>
          </header>

          <div className="grid gap-0 xl:grid-cols-[minmax(0,1fr)_360px]">
            <div className="min-w-0">
              <section
                aria-labelledby="inbox-stats"
                className="grid gap-3 border-b px-5 py-4 sm:grid-cols-3 lg:px-6"
              >
                <h2 id="inbox-stats" className="sr-only">
                  Inbox stats
                </h2>
                {inboxStats.map((stat) => {
                  const Icon = stat.icon

                  return (
                    <div key={stat.label} className="rounded-md border bg-card p-3">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
                      </div>
                      <p className="mt-2 text-2xl font-semibold">{stat.value}</p>
                    </div>
                  )
                })}
              </section>

              <section aria-labelledby="ticket-list-title" className="px-5 py-4 lg:px-6">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <h2 id="ticket-list-title" className="text-base font-semibold">
                    Latest tickets
                  </h2>
                  <p className="text-sm text-muted-foreground">{tickets.length} total</p>
                </div>

                <div className="overflow-hidden rounded-md border">
                  <ul className="divide-y" aria-label="Ticket list">
                    {tickets.map((ticket) => {
                      const StatusIcon = statusIcons[ticket.status]

                      return (
                        <li key={ticket.id}>
                          <article
                            id={ticket.id}
                            className="grid gap-3 bg-background p-4 sm:grid-cols-[minmax(0,1fr)_auto]"
                          >
                            <span className="min-w-0 space-y-2">
                              <span className="flex flex-wrap items-center gap-2">
                                <span className="font-mono text-xs text-muted-foreground">
                                  {ticket.id}
                                </span>
                                <span className="rounded-md border px-2 py-0.5 text-xs">
                                  {ticket.channel}
                                </span>
                                <span
                                  className={cn(
                                    "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs",
                                    statusStyles[ticket.status]
                                  )}
                                >
                                  <StatusIcon className="size-3" aria-hidden="true" />
                                  {statusLabels[ticket.status]}
                                </span>
                                <span
                                  className={cn(
                                    "rounded-md border px-2 py-0.5 text-xs",
                                    priorityStyles[ticket.priority]
                                  )}
                                >
                                  {priorityLabels[ticket.priority]}
                                </span>
                              </span>
                              <span className="block truncate font-medium">
                                {ticket.subject}
                              </span>
                              <span className="block text-sm leading-6 text-muted-foreground">
                                {ticket.customer} · assigned to {ticket.assignee}
                              </span>
                            </span>
                            <span className="text-sm text-muted-foreground sm:pt-1">
                              {ticket.updatedAt}
                            </span>
                          </article>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </section>
            </div>

            <aside className="border-t px-5 py-4 xl:border-l xl:border-t-0 lg:px-6">
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="font-mono text-xs text-muted-foreground">
                    {selectedTicket.id}
                  </p>
                  <h2 className="text-lg font-semibold">Edit ticket</h2>
                </div>

                <dl className="grid gap-3 text-sm">
                  <div className="flex items-center justify-between gap-3 border-b pb-2">
                    <dt className="text-muted-foreground">Customer</dt>
                    <dd className="font-medium">{selectedTicket.customer}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-b pb-2">
                    <dt className="text-muted-foreground">Assignee</dt>
                    <dd className="font-medium">{selectedTicket.assignee}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-b pb-2">
                    <dt className="text-muted-foreground">Updated</dt>
                    <dd className="font-medium">{selectedTicket.updatedAt}</dd>
                  </div>
                </dl>

                <TicketEditForm
                  ticketId={selectedTicket.id}
                  defaultValues={{
                    subject: selectedTicket.subject,
                    summary: selectedTicket.summary,
                  }}
                />
              </div>
            </aside>
          </div>
        </section>
      </div>
    </main>
  )
}
