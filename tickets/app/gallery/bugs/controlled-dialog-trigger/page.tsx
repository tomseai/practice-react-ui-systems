"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Send } from "lucide-react"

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

export default function ControlledDialogTriggerPage() {
  const [open, setOpen] = useState(false)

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
          <h1 className="text-3xl font-semibold">Controlled dialog trigger</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Open the transfer dialog, close it with Escape, and continue from
            the launch control.
          </p>
        </header>

        <section aria-labelledby="controlled-trigger-drill" className="space-y-4">
          <h2 id="controlled-trigger-drill" className="text-lg font-semibold">
            Transfer ticket
          </h2>
          <div className="rounded-lg border bg-card p-4">
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button>Start transfer</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Transfer ticket</DialogTitle>
                  <DialogDescription>
                    Send this ticket to another queue for follow-up.
                  </DialogDescription>
                </DialogHeader>

                <div className="grid gap-2">
                  <Label htmlFor="transfer-queue">Target queue</Label>
                  <Input
                    id="transfer-queue"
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
                    <Send data-icon="inline-start" aria-hidden="true" />
                    Transfer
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
