export function AboutSection() {
  return (
    <section id="about" className="py-12 sm:py-16">
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-semibold tracking-tight">About Techodea</h2>
          <p className="mt-3 text-pretty leading-relaxed text-foreground/80">
            Techodea is a small team of senior engineers, designers, and product thinkers. We partner with founders and
            enterprises to launch durable software—on time and with a calm process. We keep scope crisp, communicate
            clearly, and obsess over quality.
          </p>
        </div>
        <aside className="rounded-lg border bg-card p-4">
          <p className="text-sm">Core stack: Next.js, TypeScript, Tailwind, cloud‑native services, and practical AI.</p>
          <ul className="mt-3 list-disc pl-5 text-sm text-foreground/80">
            <li>Accessible, semantic UI</li>
            <li>Performance and reliability first</li>
            <li>Security and privacy by default</li>
          </ul>
        </aside>
      </div>
    </section>
  )
}
