"use client"

import Link from "next/link"
import { ArrowLeft, SlidersHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function PopoversPage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-8 sm:px-8 lg:px-10">
        <header className="space-y-2 border-b pb-6">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/gallery">
              <ArrowLeft data-icon="inline-start" aria-hidden="true" />
              Gallery
            </Link>
          </Button>
          <h1 className="text-3xl font-semibold">Popovers</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Anchored overlays for lightweight controls that do not need a modal
            focus trap.
          </p>
        </header>

        <section aria-labelledby="ticket-filter-popover" className="space-y-4">
          <h2 id="ticket-filter-popover" className="text-lg font-semibold">
            Ticket filters
          </h2>
          <div className="rounded-lg border bg-card p-4">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">
                  <SlidersHorizontal
                    data-icon="inline-start"
                    aria-hidden="true"
                  />
                  Filters
                </Button>
              </PopoverTrigger>
              <PopoverContent align="start">
                <div className="grid gap-4">
                  <div className="space-y-1">
                    <h3 className="text-sm font-medium">Filters</h3>
                    <p className="text-sm leading-6 text-muted-foreground">
                      Narrow the ticket list without leaving the current view.
                    </p>
                  </div>

                  <fieldset className="grid gap-2">
                    <legend className="text-sm font-medium">Priority</legend>
                    <RadioGroup defaultValue="all" aria-label="Priority">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem id="priority-all" value="all" />
                        <Label htmlFor="priority-all" className="font-normal">
                          All priorities
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem id="priority-urgent" value="urgent" />
                        <Label htmlFor="priority-urgent" className="font-normal">
                          Urgent only
                        </Label>
                      </div>
                    </RadioGroup>
                  </fieldset>

                  <div className="flex items-center gap-2">
                    <Checkbox id="assigned-to-me" defaultChecked />
                    <Label htmlFor="assigned-to-me" className="font-normal">
                      Assigned to me
                    </Label>
                  </div>

                  <Button type="button" size="sm">
                    Apply filters
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </section>
      </div>
    </main>
  )
}
