import Link from "next/link"
import Image from "next/image"

export function LookbookPreview() {
  return (
    <Link href="/lookbook" className="group relative block h-[70vh] min-h-[460px] overflow-hidden">
      <Image
        src="/lookbook/beach.png"
        alt="Lookbook Planet Wave"
        fill
        sizes="480px"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <p className="text-[0.65rem] uppercase tracking-[0.4em] text-white/70">
          Editorial
        </p>
        <h2 className="mt-2 font-heading text-3xl leading-tight">
          Lookbook Verão 25
        </h2>
        <span className="mt-3 inline-block border-b border-white pb-1 text-[0.7rem] uppercase tracking-[0.2em]">
          Ver editorial
        </span>
      </div>
    </Link>
  )
}
