import Image from "next/image"
import { SiteFooter } from "@/components/shell/site-footer"

export default function SobrePage() {
  return (
    <div className="pb-14">
      <div className="relative h-[56vh] min-h-[380px] w-full overflow-hidden">
        <Image
          src="/lookbook/rocks.png"
          alt="A cultura Planet Wave"
          fill
          priority
          sizes="480px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
          <p className="text-[0.65rem] uppercase tracking-[0.4em] text-white/70">
            Sobre a marca
          </p>
          <h1 className="mt-2 font-heading text-4xl leading-tight">
            Planet Wave
          </h1>
        </div>
      </div>

      <div className="px-6 py-10">
        <p className="font-heading text-2xl leading-snug text-balance">
          Ride The Wave. Live The Culture.
        </p>
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
          A Planet Wave nasceu no encontro do mar com a cidade. Traduzimos a
          cultura do surf em peças atemporais, minimalistas e feitas para durar
          — do costão ao asfalto.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Trabalhamos com tecidos de alta qualidade, processos responsáveis e um
          time apaixonado por design e pelo oceano. Cada coleção é um convite
          para viver a cultura, não apenas vestir uma marca.
        </p>

        <div className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-8 text-center">
          {[
            { n: "+12", label: "Anos de história" },
            { n: "+40", label: "Revendedores" },
            { n: "100%", label: "Feito no Brasil" },
          ].map((s) => (
            <div key={s.label}>
              <p className="font-heading text-2xl">{s.n}</p>
              <p className="mt-1 text-[0.6rem] uppercase tracking-widest text-muted-foreground">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <SiteFooter />
    </div>
  )
}
