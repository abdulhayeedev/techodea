import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    title: "Product Engineering",
    desc: "End‑to‑end web and mobile development with strong UX and reliability.",
  },
  {
    title: "AI Integration",
    desc: "Practical AI features using industry models and safe, secure patterns.",
  },
  {
    title: "Cloud & DevOps",
    desc: "CI/CD, observability, cost‑efficient infra, and performance tuning.",
  },
  {
    title: "Design Systems",
    desc: "Accessible component libraries and tokens for fast iteration.",
  },
  {
    title: "Data Platforms",
    desc: "ETL, analytics, and dashboards that drive clear decisions.",
  },
  {
    title: "Team Enablement",
    desc: "Audits, training, and pairing to uplevel your organization.",
  },
]

export function ServicesGrid() {
  return (
    <section id="services" className="py-8 sm:py-12">
      <header className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight">Services</h2>
        <p className="mt-1 text-sm text-foreground/70">Clear outcomes. Senior execution. Transparent communication.</p>
      </header>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <Card key={s.title} className="border-border">
            <CardHeader>
              <CardTitle className="text-lg">{s.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-foreground/80">{s.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
