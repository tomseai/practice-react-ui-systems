"use client"

import Link from "next/link"
import { ArrowLeft, Save } from "lucide-react"

import { Button } from "@/components/ui/button"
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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

function TransferTrigger() {
  return (
    <div
      role="button"
      tabIndex={0}
      className="inline-flex h-8 items-center justify-center rounded-lg bg-primary px-2.5 text-sm font-medium text-primary-foreground outline-none transition-all focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      Start transfer
    </div>
  )
}

export default function DialogCustomTriggerRefPage() {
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
          <h1 className="text-3xl font-semibold">Dialog custom trigger ref</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Open the dialog from a custom trigger, close it, and continue from
            the launcher.
          </p>
        </header>

        <section aria-labelledby="custom-trigger-drill" className="space-y-4">
          <h2 id="custom-trigger-drill" className="text-lg font-semibold">
            Transfer ticket
          </h2>
          <div className="rounded-lg border bg-card p-4">
            <Dialog>
              <DialogTrigger asChild>
                <TransferTrigger />
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Transfer ticket</DialogTitle>
                  <DialogDescription>
                    Send this ticket to another queue for follow-up.
                  </DialogDescription>
                </DialogHeader>

                <div className="grid gap-2">
                  <Label htmlFor="custom-trigger-queue">Target queue</Label>
                  <Input
                    id="custom-trigger-queue"
                    defaultValue="Refund escalations"
                    autoFocus
                  />
                </div>

                <DialogFooter>
                  <DialogClose asChild>
                    <Button type="button" variant="outline">
                      Cancel
                    </Button>
                  </DialogClose>
                  <Button type="button">
                    <Save data-icon="inline-start" aria-hidden="true" />
                    Save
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
