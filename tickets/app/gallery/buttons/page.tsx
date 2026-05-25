import Link from "next/link"
import { ArrowLeft, Check, LoaderCircle, Save } from "lucide-react"

import { Button } from "@/components/ui/button"

const variants = ["default", "secondary", "outline", "ghost", "destructive"] as const
const sizes = ["xs", "sm", "default", "lg"] as const

export default function ButtonsPage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-8 sm:px-8 lg:px-10">
        <header className="flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/gallery">
                <ArrowLeft data-icon="inline-start" aria-hidden="true" />
                Gallery
              </Link>
            </Button>
            <h1 className="text-3xl font-semibold">Buttons</h1>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground">
              Baseline button states for focus, disabled behavior, icon spacing,
              and width stability checks.
            </p>
          </div>
        </header>

        <section aria-labelledby="button-variants" className="space-y-4">
          <h2 id="button-variants" className="text-lg font-semibold">
            Variants
          </h2>
          <div className="flex flex-wrap gap-3 rounded-lg border bg-card p-4">
            {variants.map((variant) => (
              <Button key={variant} variant={variant}>
                {variant}
              </Button>
            ))}
          </div>
        </section>

        <section aria-labelledby="button-sizes" className="space-y-4">
          <h2 id="button-sizes" className="text-lg font-semibold">
            Sizes
          </h2>
          <div className="flex flex-wrap items-center gap-3 rounded-lg border bg-card p-4">
            {sizes.map((size) => (
              <Button key={size} size={size} variant="outline">
                {size}
              </Button>
            ))}
          </div>
        </section>

        <section aria-labelledby="button-states" className="space-y-4">
          <h2 id="button-states" className="text-lg font-semibold">
            States
          </h2>
          <div className="grid gap-3 rounded-lg border bg-card p-4 sm:grid-cols-2 lg:grid-cols-4">
            <Button>
              <Save data-icon="inline-start" aria-hidden="true" />
              Save
            </Button>
            <Button disabled>
              <Save data-icon="inline-start" aria-hidden="true" />
              Disabled
            </Button>
            <Button aria-busy="true" className="min-w-28">
              <LoaderCircle
                data-icon="inline-start"
                className="animate-spin"
                aria-hidden="true"
              />
              Saving
            </Button>
            <Button variant="secondary" className="min-w-28">
              <Check data-icon="inline-start" aria-hidden="true" />
              Saved
            </Button>
          </div>
        </section>
      </div>
    </main>
  )
}

