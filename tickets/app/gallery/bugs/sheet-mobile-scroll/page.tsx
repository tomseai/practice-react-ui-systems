"use client"

import Link from "next/link"
import { ArrowLeft, PanelRightOpen, Save } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Textarea } from "@/components/ui/textarea"

const checklist = [
  "Confirm customer identity",
  "Review refund history",
  "Check payment processor status",
  "Attach latest customer reply",
  "Confirm escalation owner",
  "Set callback window",
]

export default function SheetMobileScrollPage() {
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
          <h1 className="text-3xl font-semibold">Sheet mobile scroll</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Open a long triage drawer on a small viewport and reach the save action.
          </p>
        </header>

        <section aria-labelledby="sheet-scroll-drill" className="space-y-4">
          <h2 id="sheet-scroll-drill" className="text-lg font-semibold">
            Triage drawer
          </h2>
          <div className="rounded-lg border bg-card p-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button>
                  <PanelRightOpen data-icon="inline-start" aria-hidden="true" />
                  Open triage drawer
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Triage ticket</SheetTitle>
                  <SheetDescription>
                    Fill in the handoff details before assigning the refund escalation.
                  </SheetDescription>
                </SheetHeader>

                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="triage-owner">Owner</Label>
                    <Input
                      id="triage-owner"
                      defaultValue="Refund escalation"
                      autoFocus
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="triage-priority">Priority</Label>
                    <Input id="triage-priority" defaultValue="High" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="triage-window">Callback window</Label>
                    <Input id="triage-window" defaultValue="Today, 16:00-18:00" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="triage-summary">Customer summary</Label>
                    <Textarea
                      id="triage-summary"
                      defaultValue="Customer has retried the refund flow twice and needs a human follow-up."
                      rows={5}
                    />
                  </div>
                  <fieldset className="grid gap-3 rounded-lg border p-3">
                    <legend className="px-1 text-sm font-medium">
                      Handoff checklist
                    </legend>
                    {checklist.map((item) => (
                      <label key={item} className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="size-4 accent-primary" />
                        <span>{item}</span>
                      </label>
                    ))}
                  </fieldset>
                  <div className="grid gap-2">
                    <Label htmlFor="triage-note">Internal note</Label>
                    <Textarea
                      id="triage-note"
                      defaultValue="Ask processor support to confirm whether the retry job has been queued."
                      rows={6}
                    />
                  </div>
                </div>

                <SheetFooter>
                  <SheetClose asChild>
                    <Button type="button" variant="outline">
                      Cancel
                    </Button>
                  </SheetClose>
                  <Button type="button">
                    <Save data-icon="inline-start" aria-hidden="true" />
                    Save triage
                  </Button>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </div>
        </section>
      </div>
    </main>
  )
}
