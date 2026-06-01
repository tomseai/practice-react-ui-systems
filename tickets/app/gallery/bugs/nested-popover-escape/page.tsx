"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Save, SlidersHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function NestedPopoverEscapePage() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [popoverOpen, setPopoverOpen] = useState(false)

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
          <h1 className="text-3xl font-semibold">Nested popover Escape</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Open the routing dialog, open filters inside it, then close the
            innermost layer with Escape.
          </p>
        </header>

        <section aria-labelledby="nested-overlay-drill" className="space-y-4">
          <h2 id="nested-overlay-drill" className="text-lg font-semibold">
            Ticket routing
          </h2>
          <div className="rounded-lg border bg-card p-4">
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button>Open routing</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Ticket routing</DialogTitle>
                  <DialogDescription>
                    Assign routing filters before saving the ticket.
                  </DialogDescription>
                </DialogHeader>

                <div className="flex items-center justify-between gap-4 rounded-md border bg-background p-3">
                  <div className="space-y-1">
                    <h3 className="text-sm font-medium">Routing filters</h3>
                    <p className="text-sm text-muted-foreground">
                      Pick the active queue and assignment rule.
                    </p>
                  </div>
                  <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
                    <PopoverTrigger asChild>
                      <Button type="button" variant="outline">
                        <SlidersHorizontal
                          data-icon="inline-start"
                          aria-hidden="true"
                        />
                        Filters
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent
                      align="end"
                      onEscapeKeyDown={() => {
                        setPopoverOpen(false)
                        setDialogOpen(false)
                      }}
                    >
                      <div className="grid gap-4">
                        <div className="space-y-1">
                          <h4 className="text-sm font-medium">Filters</h4>
                          <p className="text-sm leading-6 text-muted-foreground">
                            Apply temporary routing filters.
                          </p>
                        </div>

                        <fieldset className="grid gap-2">
                          <legend className="text-sm font-medium">Queue</legend>
                          <RadioGroup defaultValue="refunds" aria-label="Queue">
                            <div className="flex items-center gap-2">
                              <RadioGroupItem
                                id="queue-refunds"
                                value="refunds"
                              />
                              <Label
                                htmlFor="queue-refunds"
                                className="font-normal"
                              >
                                Refunds
                              </Label>
                            </div>
                            <div className="flex items-center gap-2">
                              <RadioGroupItem
                                id="queue-escalations"
                                value="escalations"
                              />
                              <Label
                                htmlFor="queue-escalations"
                                className="font-normal"
                              >
                                Escalations
                              </Label>
                            </div>
                          </RadioGroup>
                        </fieldset>

                        <div className="flex items-center gap-2">
                          <Checkbox id="only-my-region" defaultChecked />
                          <Label htmlFor="only-my-region" className="font-normal">
                            Only my region
                          </Label>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>

                <DialogFooter>
                  <DialogClose asChild>
                    <Button type="button" variant="outline">
                      Cancel
                    </Button>
                  </DialogClose>
                  <Button type="button">
                    <Save data-icon="inline-start" aria-hidden="true" />
                    Save routing
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </section>
      </div>
    </main>
  )
}
