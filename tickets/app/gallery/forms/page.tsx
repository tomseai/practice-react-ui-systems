import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function FormsPage() {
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
          <h1 className="text-3xl font-semibold">Forms</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Overlay-free form controls — the Phase B baseline before composite
            fields arrive. Native controls are used on purpose.
          </p>
        </header>

        <section aria-labelledby="text-inputs" className="space-y-4">
          <h2 id="text-inputs" className="text-lg font-semibold">
            Text inputs
          </h2>
          <div className="grid gap-4 rounded-lg border bg-card p-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="story-default">Default</Label>
              <Input id="story-default" placeholder="agent@example.com" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="story-invalid">Invalid</Label>
              <Input
                id="story-invalid"
                defaultValue="not-an-email"
                aria-invalid="true"
                aria-describedby="story-invalid-error"
              />
              <p id="story-invalid-error" className="text-xs text-destructive">
                Enter a valid email.
              </p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="story-disabled">Disabled</Label>
              <Input id="story-disabled" defaultValue="Locked" disabled />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="story-textarea">Textarea</Label>
              <Textarea id="story-textarea" placeholder="Notes…" rows={3} />
            </div>
          </div>
        </section>

        <section aria-labelledby="native-controls" className="space-y-4">
          <h2 id="native-controls" className="text-lg font-semibold">
            Native controls
          </h2>
          <div className="grid gap-5 rounded-lg border bg-card p-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="story-select">Priority (native select)</Label>
              <select
                id="story-select"
                defaultValue="normal"
                className="h-9 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="normal">Normal</option>
              </select>
            </div>

            <fieldset className="grid gap-2">
              <legend className="text-sm font-medium">Channel</legend>
              {["Email", "Chat", "Phone"].map((channel) => (
                <Label key={channel} className="w-fit font-normal">
                  <input
                    type="radio"
                    name="story-channel"
                    value={channel}
                    defaultChecked={channel === "Email"}
                    className="size-4 accent-primary"
                  />
                  {channel}
                </Label>
              ))}
            </fieldset>

            <Label className="w-fit font-normal">
              <input type="checkbox" className="size-4 accent-primary" defaultChecked />
              Email me on reply
            </Label>
          </div>
        </section>
      </div>
    </main>
  )
}
