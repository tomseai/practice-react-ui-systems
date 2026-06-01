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
import { Textarea } from "@/components/ui/textarea"

export default function DialogsPage() {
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
          <h1 className="text-3xl font-semibold">Dialogs</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Modal overlay primitives for focus trapping, Escape behavior, and
            focus restoration drills.
          </p>
        </header>

        <section aria-labelledby="basic-dialog" className="space-y-4">
          <h2 id="basic-dialog" className="text-lg font-semibold">
            Basic edit dialog
          </h2>
          <div className="rounded-lg border bg-card p-4">
            <Dialog>
              <DialogTrigger asChild>
                <Button>Edit ticket</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit ticket</DialogTitle>
                  <DialogDescription>
                    Update the visible ticket fields without leaving the inbox.
                  </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="dialog-subject">Subject</Label>
                    <Input
                      id="dialog-subject"
                      defaultValue="Refund retry"
                      autoFocus
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="dialog-summary">Summary</Label>
                    <Textarea
                      id="dialog-summary"
                      defaultValue="Customer needs a follow-up on the delayed refund."
                      rows={4}
                    />
                  </div>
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
