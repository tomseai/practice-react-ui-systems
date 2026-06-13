"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const assignees = [
  "Ada Lovelace",
  "Grace Hopper",
  "Katherine Johnson",
  "Margaret Hamilton",
]

export default function ComboboxKeyboardFlowPage() {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [selected, setSelected] = React.useState("No assignee selected")

  const filteredAssignees = assignees.filter((assignee) =>
    assignee.toLowerCase().includes(query.toLowerCase())
  )

  function selectAssignee(assignee: string) {
    setSelected(`${assignee} selected`)
    setQuery(assignee)
    setOpen(false)
  }

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-6 py-8 sm:px-8 lg:px-10">
        <header className="space-y-2 border-b pb-6">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/gallery">
              <ArrowLeft data-icon="inline-start" aria-hidden="true" />
              Gallery
            </Link>
          </Button>
          <h1 className="text-3xl font-semibold">Combobox keyboard flow</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Assign a ticket from a searchable composite field.
          </p>
        </header>

        <section aria-labelledby="combobox-keyboard-drill" className="space-y-4">
          <h2 id="combobox-keyboard-drill" className="text-lg font-semibold">
            Ticket owner
          </h2>
          <div className="space-y-4 rounded-lg border bg-card p-4">
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="assignee-combobox">
                Assignee
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="assignee-combobox"
                  role="combobox"
                  aria-controls="assignee-options"
                  aria-expanded={open}
                  aria-autocomplete="list"
                  aria-activedescendant=""
                  className="pl-9"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value)
                    setOpen(true)
                  }}
                  onFocus={() => setOpen(true)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setOpen(false)
                    }
                  }}
                />

                {open ? (
                  <div
                    id="assignee-options"
                    role="listbox"
                    className="absolute top-11 left-0 z-50 grid w-full gap-1 rounded-md border bg-popover p-1 text-sm text-popover-foreground shadow-md"
                  >
                    {filteredAssignees.map((assignee, index) => (
                      <button
                        id={`assignee-option-${index}`}
                        key={assignee}
                        type="button"
                        role="option"
                        aria-selected="false"
                        className="rounded-sm px-2 py-1.5 text-left hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
                        onClick={() => selectAssignee(assignee)}
                      >
                        {assignee}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>

            <p aria-live="polite" className="text-sm text-muted-foreground">
              {selected}
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
