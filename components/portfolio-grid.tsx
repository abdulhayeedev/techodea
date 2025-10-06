import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type Project = {
  title: string
  summary: string
  image: string
  tags: string[]
}

const projects: Project[] = [
  {
    title: "Nimbus AI Dashboard",
    summary: "Analytics and insights platform with safe AI assistants and robust RBAC.",
    image: "/placeholder.jpg",
    tags: ["Next.js", "AI", "RBAC"],
  },
  {
    title: "Fabrikam Mobile",
    summary: "Cross-platform app with offline-first sync and strong UX.",
    image: "/placeholder.jpg",
    tags: ["Mobile", "Offline-first", "Design System"],
  },
  {
    title: "Northwind Cloud",
    summary: "Cost-efficient infra, observability, and CI/CD at scale.",
    image: "/placeholder.jpg",
    tags: ["Cloud", "DevOps", "Observability"],
  },
]

export function PortfolioGrid() {
  return (
    <section className="py-10 sm:py-12">
      <header className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight">Selected work</h2>
        <p className="mt-1 text-sm text-foreground/70">A few recent engagements and product builds.</p>
      </header>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <Card key={p.title} className="overflow-hidden">
            <div className="aspect-[16/9] w-full overflow-hidden border-b bg-muted">
              <Image
                src={p.image || "/placeholder.svg"}
                alt={`${p.title} cover image`}
                width={800}
                height={450}
                className="h-full w-full object-cover"
              />
            </div>
            <CardHeader>
              <CardTitle className="text-lg">{p.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-foreground/80">{p.summary}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border px-2 py-1 text-xs text-foreground/70">
                    {t}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
