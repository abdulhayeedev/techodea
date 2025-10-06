import Link from "next/link"
import { Button } from "@/components/ui/button"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="font-mono text-lg font-semibold tracking-tight">
          <span className="sr-only">Techodea Home</span>
          techodea
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          <a href="#services" className="text-sm text-foreground/80 hover:text-foreground">
            Services
          </a>
          <Link href="/portfolio" className="text-sm text-foreground/80 hover:text-foreground">
            Portfolio
          </Link>
          <a href="#about" className="text-sm text-foreground/80 hover:text-foreground">
            About
          </a>
          <a href="#contact" className="text-sm text-foreground/80 hover:text-foreground">
            Contact
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <nav aria-label="Social media" className="flex items-center gap-2">
            <a
              href="https://github.com/techodea"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Techodea on GitHub"
              className="text-foreground/70 hover:text-foreground"
              title="GitHub"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.34-1.75-1.34-1.75-1.1-.75.08-.73.08-.73 1.22.09 1.86 1.26 1.86 1.26 1.08 1.85 2.84 1.32 3.53 1.01.11-.79.42-1.32.76-1.62-2.67-.31-5.47-1.33-5.47-5.91 0-1.3.47-2.36 1.24-3.19-.12-.31-.54-1.56.12-3.25 0 0 1.01-.32 3.3 1.22a11.47 11.47 0 0 1 6 0c2.28-1.54 3.29-1.22 3.29-1.22.66 1.69.25 2.94.12 3.25.77.83 1.24 1.89 1.24 3.19 0 4.6-2.81 5.59-5.49 5.89.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.58A12 12 0 0 0 12 .5Z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/techodea"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Techodea on LinkedIn"
              className="text-foreground/70 hover:text-foreground"
              title="LinkedIn"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.5 8.5h4V23h-4V8.5Zm7 0h3.8v1.98h.06c.53-1 1.83-2.06 3.77-2.06C19.9 8.42 22 10.5 22 14.2V23h-4v-7.6c0-1.81-.03-4.14-2.52-4.14-2.52 0-2.9 1.97-2.9 4v7.74H8.5V8.5Z" />
              </svg>
            </a>
            <a
              href="https://x.com/techodea"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Techodea on X"
              className="text-foreground/70 hover:text-foreground"
              title="X (Twitter)"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path d="M18.244 2H21.5l-7.5 8.565L22.5 22h-5.844l-6.23-7.17L3.5 22H.244l8.28-9.45L.5 2h5.906l5.62 6.48L18.244 2Zm-2.044 18h2.146L7.9 4H5.646L16.2 20Z" />
              </svg>
            </a>
          </nav>
          <div className="hidden md:block">
            <Link href="#contact">
              <Button className="bg-primary text-primary-foreground hover:opacity-90">Get a quote</Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
