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

export default function DialogInitialFocusPage() {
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
          <h1 className="text-3xl font-semibold">Dialog initial focus</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Open the assignee dialog with the keyboard and start editing without
            searching for the first field.
          </p>
        </header>

        <section aria-labelledby="initial-focus-drill" className="space-y-4">
          <h2 id="initial-focus-drill" className="text-lg font-semibold">
            Assignment
          </h2>
          <div className="rounded-lg border bg-card p-4">
            <Dialog>
              <DialogTrigger asChild>
                <Button>Edit assignee</Button>
              </DialogTrigger>
              <DialogContent
                onOpenAutoFocus={(event) => {
                  event.preventDefault()
                }}
              >
                <DialogHeader>
                  <DialogTitle>Edit assignee</DialogTitle>
                  <DialogDescription>
                    Update the person responsible for this ticket.
                  </DialogDescription>
                </DialogHeader>

                <div className="grid gap-2">
                  <Label htmlFor="initial-focus-assignee">Assignee</Label>
                  <Input
                    id="initial-focus-assignee"
                    defaultValue="Mira Novak"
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
