"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("sending")
    const formData = new FormData(e.currentTarget)
    const payload = Object.fromEntries(formData.entries())

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      if (res.ok) setStatus("sent")
      else setStatus("error")
    } catch {
      setStatus("error")
    }
  }

  return (
    <section id="contact" className="py-12 sm:py-16">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight">Contact</h2>
        <p className="mt-1 text-sm text-foreground/70">
          Tell us briefly about your project. We’ll reply within 1–2 business days.
        </p>
      </div>

      <form onSubmit={onSubmit} className="grid gap-4 rounded-lg border bg-card p-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" required placeholder="Your name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required placeholder="you@company.com" />
        </div>
        <div className="sm:col-span-2 space-y-2">
          <Label htmlFor="message">Project details</Label>
          <Textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="A few sentences about goals, scope, and timeline."
          />
        </div>
        <div className="sm:col-span-2 flex items-center justify-between">
          <p className="text-xs text-foreground/60">We never share your information.</p>
          <Button
            type="submit"
            className="bg-primary text-primary-foreground hover:opacity-90"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </Button>
        </div>

        {status === "sent" && (
          <p className="sm:col-span-2 rounded-md bg-accent/15 px-3 py-2 text-sm text-accent">
            Thanks! We’ll be in touch shortly.
          </p>
        )}
        {status === "error" && (
          <p className="sm:col-span-2 rounded-md bg-destructive/10 px-3 py-2 text-sm">
            Something went wrong. Please try again.
          </p>
        )}
      </form>
    </section>
  )
}
