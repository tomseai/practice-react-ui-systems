"use client"

import Link from "next/link"
import { ArrowLeft, Copy, Info } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function TooltipsPage() {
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
          <h1 className="text-3xl font-semibold">Tooltips</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Lightweight descriptions for icon actions and compact metadata.
          </p>
        </header>

        <TooltipProvider delayDuration={0}>
          <section aria-labelledby="icon-tooltip" className="space-y-4">
            <h2 id="icon-tooltip" className="text-lg font-semibold">
              Icon action tooltip
            </h2>
            <div className="flex items-center gap-3 rounded-lg border bg-card p-4">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Copy ticket id"
                  >
                    <Copy aria-hidden="true" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Copy ticket id</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Priority information"
                  >
                    <Info aria-hidden="true" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  Priority is recalculated after each reply
                </TooltipContent>
              </Tooltip>
            </div>
          </section>
        </TooltipProvider>
      </div>
    </main>
  )
}
