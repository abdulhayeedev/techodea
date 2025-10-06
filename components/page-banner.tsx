type Props = {
  title: string
  subtitle?: string
}

export function PageBanner({ title, subtitle }: Props) {
  return (
    <section aria-label={`${title} banner`} className="rounded-xl bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        {subtitle ? (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-primary-foreground/90">{subtitle}</p>
        ) : null}
      </div>
    </section>
  )
}
