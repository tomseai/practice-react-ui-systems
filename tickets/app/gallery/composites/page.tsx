import Link from "next/link"
import { ArrowLeft, ChevronsUpDown } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function CompositeFieldsPage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-6 py-8 sm:px-8 lg:px-10">
        <header className="space-y-2 border-b pb-6">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/gallery">
              <ArrowLeft data-icon="inline-start" aria-hidden="true" />
              Gallery
            </Link>
          </Button>
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-md bg-primary/10 text-primary">
              <ChevronsUpDown className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-3xl font-semibold">Composite fields</h1>
              <p className="mt-1 text-base leading-7 text-muted-foreground">
                Phase D starts with focused bug katas for overlay-backed form
                fields.
              </p>
            </div>
          </div>
        </header>

        <section aria-labelledby="phase-d-start" className="space-y-4">
          <h2 id="phase-d-start" className="text-lg font-semibold">
            Phase D focus
          </h2>
          <div className="rounded-lg border bg-card p-4 text-sm leading-6 text-muted-foreground">
            Composite field stories will land here after the drill loop proves
            the core keyboard and overlay behavior.
          </div>
        </section>
      </div>
    </main>
  )
}
