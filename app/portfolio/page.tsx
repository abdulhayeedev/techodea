import { PageBanner } from "@/components/page-banner"
import { PortfolioGrid } from "@/components/portfolio-grid"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function PortfolioPage() {
  return (
    <>
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="py-6" />
      </div>
      <PageBanner title="Portfolio" subtitle="A selection of recent projects and engagements." />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PortfolioGrid />
        <section className="mb-12 rounded-lg border bg-card p-6">
          <h2 className="text-xl font-semibold tracking-tight">Looking for something specific?</h2>
          <p className="mt-2 text-sm text-foreground/80">
            If you’d like to see a relevant case study, reach out and we’ll share details privately.
          </p>
          <div className="mt-4">
            <a href="/#contact" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
              Contact Techodea
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
