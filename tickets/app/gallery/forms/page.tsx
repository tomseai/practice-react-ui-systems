import Link from "next/link"
import {
  ArrowLeft,
  Bell,
  Bold,
  Italic,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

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
            Overlay-free form controls - the Phase B baseline before composite
            fields arrive.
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
              <Textarea id="story-textarea" placeholder="Notes..." rows={3} />
            </div>
          </div>
        </section>

        <section aria-labelledby="choice-controls" className="space-y-4">
          <h2 id="choice-controls" className="text-lg font-semibold">
            Choice controls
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
              <RadioGroup defaultValue="email" aria-label="Channel">
                <div className="flex items-center gap-2">
                  <RadioGroupItem id="story-channel-email" value="email" />
                  <Label htmlFor="story-channel-email" className="font-normal">
                    <Mail
                      className="size-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                    Email
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem id="story-channel-chat" value="chat" />
                  <Label htmlFor="story-channel-chat" className="font-normal">
                    <MessageCircle
                      className="size-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                    Chat
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem id="story-channel-phone" value="phone" />
                  <Label htmlFor="story-channel-phone" className="font-normal">
                    <Phone
                      className="size-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                    Phone
                  </Label>
                </div>
              </RadioGroup>
            </fieldset>

            <div className="grid gap-3">
              <div className="flex items-center gap-2">
                <Checkbox id="story-email-reply" defaultChecked />
                <Label htmlFor="story-email-reply" className="font-normal">
                  Email me on reply
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="story-invalid-checkbox" aria-invalid="true" />
                <Label htmlFor="story-invalid-checkbox" className="font-normal">
                  Needs escalation
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="story-disabled-checkbox" disabled />
                <Label htmlFor="story-disabled-checkbox" className="font-normal">
                  Locked checkbox
                </Label>
              </div>
            </div>

            <div className="grid gap-3">
              <div className="flex items-center justify-between gap-4 rounded-md border bg-background p-3">
                <Label htmlFor="story-notifications" className="font-normal">
                  <Bell
                    className="size-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                  Notifications
                </Label>
                <Switch id="story-notifications" defaultChecked />
              </div>
              <div className="flex items-center justify-between gap-4 rounded-md border bg-background p-3">
                <Label htmlFor="story-disabled-switch" className="font-normal">
                  Disabled switch
                </Label>
                <Switch id="story-disabled-switch" disabled />
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="toggle-controls" className="space-y-4">
          <h2 id="toggle-controls" className="text-lg font-semibold">
            Toggle controls
          </h2>
          <div className="grid gap-5 rounded-lg border bg-card p-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <span className="text-sm font-medium">Single toggle</span>
              <Toggle aria-label="Internal note" defaultPressed>
                Internal note
              </Toggle>
            </div>

            <div className="grid gap-2">
              <span className="text-sm font-medium">Formatting group</span>
              <ToggleGroup
                type="multiple"
                defaultValue={["bold"]}
                aria-label="Formatting"
              >
                <ToggleGroupItem value="bold" aria-label="Bold" size="icon">
                  <Bold aria-hidden="true" />
                </ToggleGroupItem>
                <ToggleGroupItem value="italic" aria-label="Italic" size="icon">
                  <Italic aria-hidden="true" />
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
