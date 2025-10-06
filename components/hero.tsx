import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section aria-label="Hero" className="rounded-xl bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 lg:py-16">
        <div className="flex flex-col justify-center">
          <p className="mb-3 inline-block rounded-full bg-primary-foreground/10 px-3 py-1 text-xs font-medium text-primary-foreground/90">
            Modern software & AI
          </p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Build, ship, and scale with Techodea
          </h1>
          <p className="mt-4 text-pretty text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
            We partner with startups and enterprises to launch reliable web, mobile, and AI products—on time and with a
            calm, senior-led process.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <Link href="#contact">
              <Button variant="secondary" className="text-foreground hover:opacity-90">
                Start a project
              </Button>
            </Link>
            <Link href="#services" className="text-sm font-medium underline-offset-4 hover:underline">
              Explore services
            </Link>
          </div>
        </div>
        <div className="hidden md:block">
          {/* decorative image for visual interest */}
          <img
            src="/clean-tech-workspace.jpg"
            alt="Abstract depiction of modern technology solutions"
            className="h-full w-full rounded-lg border border-primary-foreground/20 object-cover"
          />
        </div>
      </div>
    </section>
  )
}
