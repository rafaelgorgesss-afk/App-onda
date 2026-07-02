"use client"

import Link from "next/link"
import { X } from "lucide-react"
import { Logo } from "./logo"

const groups: { title?: string; links: { label: string; href: string }[] }[] = [
  {
    links: [
      { label: "Coleção", href: "/colecao" },
      { label: "Lookbook", href: "/lookbook" },
      { label: "Promoções", href: "/promocoes" },
      { label: "Uniformes Personalizados", href: "/uniformes" },
      { label: "Revendedores", href: "/revendedores" },
    ],
  },
  {
    title: "Categorias",
    links: [
      { label: "Masculino", href: "/colecao?cat=Masculino" },
      { label: "Feminino", href: "/colecao?cat=Feminino" },
      { label: "Acessórios", href: "/colecao?cat=Acessórios" },
    ],
  },
  {
    title: "Marca",
    links: [
      { label: "Sobre a Marca", href: "/sobre" },
      { label: "Contato", href: "/contato" },
    ],
  },
]

export function MenuDrawer({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
      />
      <aside
        className={`fixed inset-y-0 left-0 z-[60] flex w-[82%] max-w-sm flex-col bg-background transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Menu principal"
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <Logo size="sm" className="items-start" />
          <button
            onClick={onClose}
            aria-label="Fechar menu"
            className="text-foreground"
          >
            <X className="h-6 w-6" strokeWidth={1.5} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 py-8">
          {groups.map((group, gi) => (
            <div key={gi} className="mb-8">
              {group.title && (
                <p className="mb-3 text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground">
                  {group.title}
                </p>
              )}
              <ul className="space-y-1">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="block py-2 font-heading text-2xl leading-tight transition-opacity hover:opacity-60"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-border px-6 py-5 text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground">
          Ride The Wave. Live The Culture.
        </div>
      </aside>
    </>
  )
}
