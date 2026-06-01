import Link from "next/link"
import { Boxes, ShieldCheck } from "lucide-react"

import { LoginForm } from "./_components/login-form"

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh bg-background text-foreground lg:grid-cols-[minmax(0,1fr)_440px]">
      <section className="flex min-h-[42dvh] flex-col justify-between border-b px-6 py-8 sm:px-8 lg:min-h-dvh lg:border-b-0 lg:border-r lg:px-10">
        <div className="flex items-center gap-2 text-sm font-medium">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Boxes className="size-4" aria-hidden="true" />
          </span>
          React UI Bug Gym
        </div>

        <div className="max-w-2xl space-y-4 py-12">
          <div className="inline-flex items-center gap-2 rounded-md border bg-muted px-2.5 py-1 text-sm text-muted-foreground">
            <ShieldCheck className="size-4" aria-hidden="true" />
            Phase A console shell
          </div>
          <h1 className="text-3xl font-semibold tracking-normal sm:text-4xl">
            Ticket operations console
          </h1>
          <p className="max-w-xl text-base leading-7 text-muted-foreground">
            The first real flow: sign in, land in the console, and scan a basic
            ticket inbox before forms, overlays, and async failure states arrive.
          </p>
        </div>

        <Link
          href="/gallery"
          className="w-fit text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Open gallery
        </Link>
      </section>

      <section className="flex items-center px-6 py-8 sm:px-8 lg:px-10">
        <div className="w-full space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold">Sign in</h2>
            <p className="text-sm leading-6 text-muted-foreground">
              Local practice credentials are prefilled.
            </p>
          </div>
          <LoginForm />
        </div>
      </section>
    </main>
  )
}
