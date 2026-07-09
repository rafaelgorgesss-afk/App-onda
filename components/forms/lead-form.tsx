"use client"

import { useState } from "react"
import { Check } from "lucide-react"

export function LeadForm({
  submitLabel = "Enviar",
  withMessage = true,
  messagePlaceholder = "Conte mais sobre o que você precisa…",
}: {
  submitLabel?: string
  withMessage?: boolean
  messagePlaceholder?: string
}) {
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-3 border border-border px-6 py-10 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-foreground text-background">
          <Check className="h-6 w-6" />
        </div>
        <p className="font-heading text-xl">Recebemos sua mensagem</p>
        <p className="text-sm text-muted-foreground">
          Nossa equipe entra em contato em breve.
        </p>
      </div>
    )
  }

  const field =
    "w-full border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground"

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
      className="flex flex-col gap-3"
    >
      <input required placeholder="Nome completo" className={field} />
      <input required type="email" placeholder="E-mail" className={field} />
      <input required placeholder="Telefone / WhatsApp" className={field} />
      {withMessage && (
        <textarea rows={4} placeholder={messagePlaceholder} className={field} />
      )}
      <button
        type="submit"
        className="mt-1 w-full bg-foreground py-4 text-[0.75rem] uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-90"
      >
        {submitLabel}
      </button>
    </form>
  )
}
