import Link from "next/link"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative h-[78vh] min-h-[520px] w-full overflow-hidden">
      <Image
        src="/campaign/hero.png"
        alt="Campanha Planet Wave no costão"
        fill
        priority
        sizes="480px"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-4 p-6 text-white">
        <p className="text-[0.65rem] uppercase tracking-[0.4em] text-white/70">
          Coleção Verão 25
        </p>
        <h1 className="font-heading text-4xl leading-[1.05] text-balance">
          Ride The Wave.
          <br />
          Live The Culture.
        </h1>
        <Link
          href="/colecao"
          className="mt-2 inline-flex items-center bg-white px-7 py-3 text-[0.7rem] uppercase tracking-[0.2em] text-black transition-opacity hover:opacity-80"
        >
          Explorar coleção
        </Link>
      </div>
    </section>
  )
}
