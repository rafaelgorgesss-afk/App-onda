import Image from "next/image"
import { LeadForm } from "@/components/forms/lead-form"
import { SiteFooter } from "@/components/shell/site-footer"

const steps = [
  { n: "01", title: "Briefing", text: "Você nos conta sobre a equipe, quantidade e prazo." },
  { n: "02", title: "Proposta", text: "Enviamos tecidos, cores e mockups para aprovação." },
  { n: "03", title: "Produção", text: "Produzimos com o padrão de qualidade Planet Wave." },
]

export default function UniformesPage() {
  return (
    <div className="pb-14">
      <div className="relative h-[52vh] min-h-[360px] w-full overflow-hidden">
        <Image
          src="/lookbook/beach.png"
          alt="Uniformes personalizados Planet Wave"
          fill
          priority
          sizes="480px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
          <p className="text-[0.65rem] uppercase tracking-[0.4em] text-white/70">
            Sob medida
          </p>
          <h1 className="mt-2 font-heading text-4xl leading-tight text-balance">
            Uniformes Personalizados
          </h1>
        </div>
      </div>

      <div className="px-6 py-10">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Criamos uniformes personalizados para equipes, escolas de surf,
          eventos e empresas. Escolha tecidos, cores e aplique sua identidade
          com o acabamento premium da Planet Wave.
        </p>

        <div className="mt-8 flex flex-col gap-6">
          {steps.map((s) => (
            <div key={s.n} className="flex gap-4">
              <span className="font-heading text-2xl text-muted-foreground">
                {s.n}
              </span>
              <div>
                <p className="font-medium">{s.title}</p>
                <p className="text-sm text-muted-foreground">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-6 pb-4">
        <h2 className="mb-4 font-heading text-2xl">Solicitar orçamento</h2>
        <LeadForm
          submitLabel="Solicitar orçamento"
          messagePlaceholder="Tipo de peça, quantidade, cores, prazo…"
        />
      </div>

      <div className="mt-10">
        <SiteFooter />
      </div>
    </div>
  )
}
