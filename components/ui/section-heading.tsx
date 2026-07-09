import Link from "next/link"

export function SectionHeading({
  eyebrow,
  title,
  href,
  hrefLabel = "Ver tudo",
}: {
  eyebrow?: string
  title: string
  href?: string
  hrefLabel?: string
}) {
  return (
    <div className="flex items-end justify-between px-4">
      <div>
        {eyebrow && (
          <p className="mb-1 text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground">
            {eyebrow}
          </p>
        )}
        <h2 className="font-heading text-2xl leading-none">{title}</h2>
      </div>
      {href && (
        <Link
          href={href}
          className="shrink-0 pb-1 text-[0.65rem] uppercase tracking-widest text-muted-foreground underline-offset-4 hover:underline"
        >
          {hrefLabel}
        </Link>
      )}
    </div>
  )
}
