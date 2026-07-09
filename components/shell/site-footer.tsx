import Link from "next/link"
import { Instagram, Youtube, Mail } from "lucide-react"
import { Logo } from "./logo"

const columns = [
  {
    title: "Loja",
    links: [
      { label: "Coleção", href: "/colecao" },
      { label: "Lookbook", href: "/lookbook" },
      { label: "Promoções", href: "/promocoes" },
      { label: "Uniformes", href: "/uniformes" },
    ],
  },
  {
    title: "Marca",
    links: [
      { label: "Sobre", href: "/sobre" },
      { label: "Revendedores", href: "/revendedores" },
      { label: "Contato", href: "/contato" },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-black px-6 py-12 text-white">
      <Logo size="md" className="items-start" />
      <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
        Moda surf e streetwear premium. Feita para quem vive a cultura do mar e
        da cidade.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-8">
        {columns.map((col) => (
          <div key={col.title}>
            <p className="mb-3 text-[0.65rem] uppercase tracking-[0.3em] text-white/40">
              {col.title}
            </p>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 flex items-center gap-5">
        <Link href="#" aria-label="Instagram" className="text-white/70 hover:text-white">
          <Instagram className="h-5 w-5" strokeWidth={1.5} />
        </Link>
        <Link href="#" aria-label="YouTube" className="text-white/70 hover:text-white">
          <Youtube className="h-5 w-5" strokeWidth={1.5} />
        </Link>
        <Link href="/contato" aria-label="E-mail" className="text-white/70 hover:text-white">
          <Mail className="h-5 w-5" strokeWidth={1.5} />
        </Link>
      </div>

      <p className="mt-10 text-[0.6rem] uppercase tracking-[0.3em] text-white/30">
        © {new Date().getFullYear()} Planet Wave. Todos os direitos reservados.
      </p>
    </footer>
  )
}
