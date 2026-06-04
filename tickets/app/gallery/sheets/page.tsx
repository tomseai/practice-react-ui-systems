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

export default function SheetsPage() {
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
          <h1 className="text-3xl font-semibold">Sheets</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Side panels for focused ticket triage without leaving the inbox.
          </p>
        </header>

        <section aria-labelledby="basic-sheet" className="space-y-4">
          <h2 id="basic-sheet" className="text-lg font-semibold">
            Ticket side panel
          </h2>
          <div className="rounded-lg border bg-card p-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button>
                  <PanelRightOpen data-icon="inline-start" aria-hidden="true" />
                  Open panel
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Edit triage</SheetTitle>
                  <SheetDescription>
                    Adjust the ticket owner and response summary.
                  </SheetDescription>
                </SheetHeader>

                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="sheet-owner">Owner</Label>
                    <Input
                      id="sheet-owner"
                      defaultValue="Refund queue"
                      autoFocus
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="sheet-summary">Summary</Label>
                    <Textarea
                      id="sheet-summary"
                      defaultValue="Customer is waiting on a refund retry."
                      rows={4}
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
                    Save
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
