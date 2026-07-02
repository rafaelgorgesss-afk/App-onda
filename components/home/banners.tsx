import Link from "next/link"
import Image from "next/image"

export function PromoBanner() {
  return (
    <section className="px-4">
      <div className="flex items-center justify-between bg-sale px-6 py-8 text-sale-foreground">
        <div>
          <p className="text-[0.65rem] uppercase tracking-[0.3em] opacity-80">
            Promoções
          </p>
          <h2 className="mt-1 font-heading text-3xl leading-none">
            Até 40% off
          </h2>
          <p className="mt-1 text-sm opacity-80">Peças selecionadas</p>
        </div>
        <Link
          href="/promocoes"
          className="border border-sale-foreground px-5 py-2.5 text-[0.7rem] uppercase tracking-[0.2em] transition-colors hover:bg-sale-foreground hover:text-sale"
        >
          Ver
        </Link>
      </div>
    </section>
  )
}

export function UniformsBanner() {
  return (
    <section className="px-4">
      <Link
        href="/uniformes"
        className="group relative block aspect-[16/10] overflow-hidden bg-secondary"
      >
        <Image
          src="/lookbook/beach.png"
          alt="Uniformes personalizados Planet Wave"
          fill
          sizes="480px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
          <p className="text-[0.65rem] uppercase tracking-[0.4em] text-white/70">
            Sob medida
          </p>
          <h2 className="mt-2 font-heading text-3xl leading-tight text-balance">
            Uniformes Personalizados
          </h2>
          <p className="mt-2 max-w-xs text-sm text-white/80">
            Para equipes, escolas de surf e eventos. Solicite um orçamento.
          </p>
          <span className="mt-4 border border-white px-6 py-2.5 text-[0.7rem] uppercase tracking-[0.2em]">
            Solicitar orçamento
          </span>
        </div>
      </Link>
    </section>
  )
}
