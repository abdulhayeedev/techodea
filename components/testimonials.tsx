import Image from "next/image"

type Testimonial = {
  name: string
  role: string
  quote: string
  logo?: string
}

const testimonials: Testimonial[] = [
  {
    name: "Ava Thompson",
    role: "CTO, Northwind",
    quote:
      "Techodea delivered a stable v1 in weeks—not months. Clear communication, pragmatic tradeoffs, and superb quality.",
  },
  {
    name: "Marcus Lee",
    role: "Head of Product, Fabrikam",
    quote: "They integrated AI features safely and effectively. Our team learned a lot from their senior engineers.",
  },
  {
    name: "Priya Patel",
    role: "Founder, Nimbus",
    quote: "From design system to deployment, Techodea made everything feel simple and calm. Highly recommend.",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" aria-label="Testimonials" className="py-12 sm:py-16">
      <header className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight">What clients say</h2>
        <p className="mt-1 text-sm text-foreground/70">Real results from real teams.</p>
      </header>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name} className="rounded-lg border bg-card p-4">
            <blockquote className="text-sm leading-relaxed text-foreground/80">“{t.quote}”</blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              <Image
                src="/public/placeholder-user.jpg"
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 rounded-full border"
              />
              <div>
                <div className="text-sm font-medium">{t.name}</div>
                <div className="text-xs text-foreground/70">{t.role}</div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
