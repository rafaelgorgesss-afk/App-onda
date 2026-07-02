import Link from "next/link"

export function AboutSection() {
  return (
    <section className="px-6 py-14 text-center">
      <p className="text-[0.65rem] uppercase tracking-[0.4em] text-muted-foreground">
        Sobre a marca
      </p>
      <p className="mx-auto mt-5 max-w-md font-heading text-2xl leading-snug text-balance">
        Nascida no encontro do mar com a cidade, a Planet Wave traduz a cultura
        do surf em peças atemporais, feitas para durar.
      </p>
      <Link
        href="/sobre"
        className="mt-6 inline-block border-b border-foreground pb-1 text-[0.7rem] uppercase tracking-[0.2em]"
      >
        Conheça nossa história
      </Link>
    </section>
  )
}
